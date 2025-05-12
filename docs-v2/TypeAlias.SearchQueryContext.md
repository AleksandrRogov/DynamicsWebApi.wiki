[dynamics-web-api](../wiki/v2-dynamics-web-api) / SearchQueryContext

# Type Alias: SearchQueryContext

> **SearchQueryContext** = `object`

The query context returned as part of response. This property is used for backend search. It's included for future feature releases and isn't currently used.

## Properties

| Property | Type | Description |
| ------ | ------ | ------ |
| <a id="alteredquery"></a> `alteredquery` | `string` | The query string that Dataverse search used to perform the query. Dataverse search uses the altered query string if the original query string contained spelling mistakes or didn't yield optimal results. |
| <a id="originalquery"></a> `originalquery` | `string` | The query string as specified in the request. |
| <a id="reason"></a> `reason` | `string`[] | The reasons behind query alter decision by Dataverse search. |
| <a id="spellsuggestions"></a> `spellsuggestions` | `string`[] | The spell suggestion that is the likely words that represent user's intent. Populated only when Dataverse alters the query search due to spell check. |
