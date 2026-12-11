package schema

import (
	"fmt"
	"net/url"
	"strconv"

	jsonschema "github.com/swaggest/jsonschema-go"
)

// PageSize is the closed set of page sizes a local list may request. It is a
// real Go enum with a numeric wire form: the members are 25, 50, and 100, and no
// layer carries a string spelling.
type PageSize int

const (
	PageSize25  PageSize = 25
	PageSize50  PageSize = 50
	PageSize100 PageSize = 100
)

// AllPageSizes is the canonical inventory, in ascending order. The TypeScript
// set and the OpenAPI enum both derive from it.
var AllPageSizes = []PageSize{PageSize25, PageSize50, PageSize100}

// IsValid reports whether v is a member of AllPageSizes. Zero is not a member:
// an omitted maximum maps to 25 before NewPageSize is called.
func (p PageSize) IsValid() bool { return inSet(p, AllPageSizes) }

// String returns the decimal spelling of the member.
func (p PageSize) String() string { return strconv.Itoa(int(p)) }

// NewPageSize accepts 25, 50, or 100. Any other value, including zero and a
// negative number, is an error; a boundary never casts an integer into a member.
func NewPageSize(raw int) (PageSize, error) {
	size := PageSize(raw)
	if !size.IsValid() {
		return 0, fmt.Errorf("page size validation failed at schema.NewPageSize: %d is outside the closed set; a list accepts only 25, 50, or 100, so map an omitted or zero maximum to 25 before calling this constructor", raw)
	}
	return size, nil
}

// JSONSchema emits the numeric enum the generated bindings consume.
func (PageSize) JSONSchema() (jsonschema.Schema, error) {
	s := jsonschema.Schema{}
	s.AddType(jsonschema.Integer)
	s.WithTitle("Page Size")
	s.WithDescription("Closed page size set for local list reads: 25, 50, or 100. The value is a number on the wire; an omitted maximum maps to 25 before validation.")
	enum := make([]any, len(AllPageSizes))
	for i, size := range AllPageSizes {
		enum[i] = int(size)
	}
	s.WithEnum(enum...)
	s.WithExamples(enum...)
	return s, nil
}

// OffsetPageQuery is the shared definition of the page and perPage query
// parameters of the offset-paged Local reads (the sessions and search reads on
// view=grouped, the sync read, the helper group members read, and the child
// sessions read), the request half of OffsetPage. page is one-based and an
// omitted page is 1. perPage is a member of the closed PageSize set and an
// omitted perPage is 25. An empty, malformed, repeated, below-one, or
// out-of-set value is refused, never clamped or defaulted. Each operation that
// embeds it states what one page counts and, when it has views, which views
// take the two parameters.
//
// The defaults are stated in the parameter descriptions and applied by
// EffectivePage and EffectivePageSize, not declared as OpenAPI default values.
// An operation that embeds the query can refuse a parameter on some of its
// views: the sync read refuses perPage on Home and both parameters on
// project-options. A default declared for the whole operation would be false
// for those requests, and a tool that sends declared defaults would get a 400.
type OffsetPageQuery struct {
	Page    *int      `query:"page" nullable:"false" minimum:"1" description:"One-based page number; omitted defaults to 1; a value below 1, or an empty, malformed, or repeated value, is refused with 400. An operation with views takes it only on the views its description names"`
	PerPage *PageSize `query:"perPage" nullable:"false" description:"Page size from the closed set 25, 50, or 100; omitted defaults to 25; zero, any other value, or an empty, malformed, or repeated value is refused with 400. An operation with views takes it only on the views its description names"`
}

// ParseOffsetPageQuery reads page and perPage from a query string and
// validates them. Other parameters are left to the caller.
func ParseOffsetPageQuery(values url.Values) (OffsetPageQuery, error) {
	q, err := readOffsetPageQuery(values)
	if err != nil {
		return q, err
	}
	return q, q.Validate()
}

// readOffsetPageQuery reads the two values without validating them, so a read
// that embeds the query can apply its own per-view rules first. A present
// parameter must carry exactly one value; an empty value is malformed, not
// absent.
func readOffsetPageQuery(values url.Values) (OffsetPageQuery, error) {
	var q OffsetPageQuery
	for _, name := range []string{"page", "perPage"} {
		entries, ok := values[name]
		switch {
		case !ok:
		case len(entries) == 0:
			// A parsed query string never yields this; a caller that builds
			// url.Values by hand can, and it is refused rather than read as
			// absent.
			return q, offsetPageQueryError("ParseOffsetPageQuery", name+" is present with no value; supply one value, or omit it for the default")
		case len(entries) > 1:
			return q, offsetPageQueryError("ParseOffsetPageQuery", name+" is repeated; supply it once so no page is chosen ambiguously")
		}
	}
	if raw, ok := values["page"]; ok {
		n, err := strconv.Atoi(raw[0])
		if err != nil {
			return q, offsetPageQueryError("ParseOffsetPageQuery", "page is malformed; supply a one-based integer, or omit it for the first page")
		}
		q.Page = &n
	}
	if raw, ok := values["perPage"]; ok {
		n, err := strconv.Atoi(raw[0])
		if err != nil {
			return q, offsetPageQueryError("ParseOffsetPageQuery", "perPage is malformed; supply 25, 50, or 100, or omit it for the default of 25")
		}
		// Reading keeps the integer as given. Validate owns the closed-set
		// rule, so a read that refuses perPage on some views can say so
		// before it says the size is outside the set.
		size := PageSize(n)
		q.PerPage = &size
	}
	return q, nil
}

// Validate refuses a perPage outside the closed set and a page below one.
func (q OffsetPageQuery) Validate() error {
	if q.PerPage != nil && !q.PerPage.IsValid() {
		return offsetPageQueryError("OffsetPageQuery", "perPage is outside the closed set; use 25, 50, or 100, or omit it for the default of 25")
	}
	if q.Page != nil && *q.Page < 1 {
		return offsetPageQueryError("OffsetPageQuery", "page is below one; supply a one-based page number or omit it for the first page")
	}
	return nil
}

// EffectivePage applies the one-based default after validation.
func (q OffsetPageQuery) EffectivePage() int {
	if q.Page == nil {
		return 1
	}
	return *q.Page
}

// EffectivePageSize applies the default of 25 after validation. A present value
// is re-parsed through the constructor and its error is returned, so an
// unvalidated non-member can never silently become a page size. A read whose
// page size depends on its view, such as LocalSyncSessionsQuery, declares its
// own EffectivePageSize, which shadows this one.
func (q OffsetPageQuery) EffectivePageSize() (PageSize, error) {
	if q.PerPage == nil {
		return PageSize25, nil
	}
	return NewPageSize(int(*q.PerPage))
}

func offsetPageQueryError(location, reason string) error {
	return fmt.Errorf("offset page query validation failed at schema.%s: %s; no page is usable until the caller corrects the request", location, reason)
}

// OffsetPage is the one page shape every offset reader returns. Items is the
// requested page; NextItems carries up to perPage rows from the next page, so a
// client can pre-compute the following page without a second read. Page is
// one-based. Revision is the store revision rendered as a decimal string, never
// an opaque revision name. A short or empty Items array may still continue: only
// an empty NextItems means the traversal is done.
type OffsetPage[T any] struct {
	Items     []T      `json:"items" nullable:"false"`
	NextItems []T      `json:"nextItems" nullable:"false"`
	Page      int      `json:"page" minimum:"1" maximum:"9007199254740991"`
	PerPage   PageSize `json:"perPage"`
	Total     int      `json:"total" minimum:"0" maximum:"9007199254740991"`
	Revision  string   `json:"revision" minLength:"1"`
}

// Validate checks the common offset-page contract and any item-owned
// validations. Domain readers own how the rows and the total are selected.
func (p OffsetPage[T]) Validate() error {
	if p.Items == nil || p.NextItems == nil {
		return fmt.Errorf("offset page validation failed at schema.OffsetPage.Validate: items or nextItems is null; callers cannot tell a usable empty page from a missing array; emit [] for either array and inspect nextItems for continuation")
	}
	if p.Page < 1 || int64(p.Page) > maxSafeJSONInteger {
		return fmt.Errorf("offset page validation failed at schema.OffsetPage.Validate: page %d is outside 1..%d; a one-based page number cannot be paged exactly; emit the requested page or 1", p.Page, maxSafeJSONInteger)
	}
	if !p.PerPage.IsValid() {
		return fmt.Errorf("offset page validation failed at schema.OffsetPage.Validate: perPage %d is outside the closed set; clients can only request 25, 50, or 100, so map an omitted maximum to 25 before emitting the page", int(p.PerPage))
	}
	if len(p.Items) > int(p.PerPage) || len(p.NextItems) > int(p.PerPage) {
		return fmt.Errorf("offset page validation failed at schema.OffsetPage.Validate: items (%d) or nextItems (%d) exceeds perPage %d; a page larger than its declared size cannot be paged exactly; serve at most perPage rows in either array", len(p.Items), len(p.NextItems), int(p.PerPage))
	}
	if p.Total < 0 || int64(p.Total) > maxSafeJSONInteger {
		return fmt.Errorf("offset page validation failed at schema.OffsetPage.Validate: total %d is outside 0..%d; clients cannot render real page numbers from an out-of-range count; emit the counted total", p.Total, maxSafeJSONInteger)
	}
	if !isDecimalRevision(p.Revision) {
		return fmt.Errorf("offset page validation failed at schema.OffsetPage.Validate: revision %q is not a decimal string; the revision is the store revision rendered as decimal digits, not an opaque name; emit store_state.revision", p.Revision)
	}
	for _, item := range p.Items {
		if v, ok := any(item).(interface{ Validate() error }); ok {
			if err := v.Validate(); err != nil {
				return err
			}
		}
	}
	for _, item := range p.NextItems {
		if v, ok := any(item).(interface{ Validate() error }); ok {
			if err := v.Validate(); err != nil {
				return err
			}
		}
	}
	return nil
}

// isDecimalRevision reports whether raw is one or more ASCII decimal digits.
func isDecimalRevision(raw string) bool {
	if raw == "" {
		return false
	}
	for _, r := range raw {
		if r < '0' || r > '9' {
			return false
		}
	}
	return true
}
