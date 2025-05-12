[dynamics-web-api](../wiki/v2-dynamics-web-api) / SearchApiOptions

# Type Alias: SearchApiOptions

> **SearchApiOptions** = `object`

## Properties

| Property | Type | Description |
| ------ | ------ | ------ |
| <a id="enableresponsecompatibility"></a> `enableResponseCompatibility?` | `boolean` | Enables compatibility of the responses between v1 and v2. Only enable this option temporarily, because it will force all response properties to be duplicated to achieve a full compatibility. |
| <a id="escapespecialcharacters"></a> `escapeSpecialCharacters?` | `boolean` | Escapes the search string. Special characters that require escaping include the following: + - & | ! ( ) { } [ ] ^ " ~ * ? : \ /. |
