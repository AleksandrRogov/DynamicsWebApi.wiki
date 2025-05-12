[dynamics-web-api](../wiki/v2-dynamics-web-api) / ApiConfig

# Interface: ApiConfig\<TOptions\>

## Type Parameters

| Type Parameter | Default type |
| ------ | ------ |
| `TOptions` | `any` |

## Properties

| Property | Type | Description |
| ------ | ------ | ------ |
| <a id="options"></a> `options?` | `TOptions` | Specific API options. Currently it is only available for the Search API . |
| <a id="path"></a> `path?` | `string` | API Path, for example: "data" or "search". |
| <a id="version"></a> `version?` | `string` | API Version to use, for example: "9.2" or "1.0". |
