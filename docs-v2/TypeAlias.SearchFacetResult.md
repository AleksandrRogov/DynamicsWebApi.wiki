[dynamics-web-api](../wiki/v2-dynamics-web-api) / SearchFacetResult

# Type Alias: SearchFacetResult

> **SearchFacetResult** = `object`

A facet query result that reports the number of documents with a field falling within a particular range or having a particular value or interval.

## Properties

### count?

> `optional` **count**: `number`

The count of documents falling within the bucket described by this facet.

***

### from

> **from**: `any`

Value indicating the inclusive lower bound of the facet's range, or null to indicate that there's no lower bound.

***

### optionalvalue

> **optionalvalue**: `any`

Another or optional value of the facet, populated while faceting on lookups.

***

### to

> **to**: `any`

Value indicating the exclusive upper bound of the facet's range, or null to indicate that there's no upper bound.

***

### type

> **type**: `"Value"` \| `"Range"`

Type of the facet.

***

### value

> **value**: `any`

Value of the facet, or the inclusive lower bound if it's an interval facet.
