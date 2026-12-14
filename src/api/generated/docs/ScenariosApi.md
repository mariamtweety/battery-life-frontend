# ScenariosApi

All URIs are relative to *http://localhost:8080/api*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**scenariosDraftGet**](#scenariosdraftget) | **GET** /scenarios/draft | Черновик текущего пользователя|
|[**scenariosFeedIdGet**](#scenariosfeedidget) | **GET** /scenarios/feed/{id} | Лента услуг|
|[**scenariosGet**](#scenariosget) | **GET** /scenarios | Список опубликованных услуг|
|[**scenariosIdDelete**](#scenariosiddelete) | **DELETE** /scenarios/{id} | Логически удалить услугу|
|[**scenariosIdLikePost**](#scenariosidlikepost) | **POST** /scenarios/{id}/like | Поставить или отменить лайк|
|[**scenariosIdPublishPut**](#scenariosidpublishput) | **PUT** /scenarios/{id}/publish | Опубликовать свой черновик|
|[**scenariosPost**](#scenariospost) | **POST** /scenarios | Создать (или обновить) черновик услуги|

# **scenariosDraftGet**
> DsScenarioDraftDetailSerializer scenariosDraftGet()

Возвращает единственный черновик авторизованного пользователя. ID с клиента не принимается.

### Example

```typescript
import {
    ScenariosApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new ScenariosApi(configuration);

const { status, data } = await apiInstance.scenariosDraftGet();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**DsScenarioDraftDetailSerializer**

### Authorization

[BearerAuth](../README.md#BearerAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**401** | Unauthorized |  -  |
|**404** | Not Found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **scenariosFeedIdGet**
> DsScenarioFeedItemSerializer scenariosFeedIdGet()

Без id — первая опубликованная услуга. С id — услуга по id. С id и next=true — следующая, с заворотом в начало ленты. Доступно без авторизации; is_liked/is_creator заполняются при наличии JWT.

### Example

```typescript
import {
    ScenariosApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new ScenariosApi(configuration);

let id: number; //ID текущей услуги (default to undefined)
let next: boolean; //Получить следующую услугу (optional) (default to undefined)

const { status, data } = await apiInstance.scenariosFeedIdGet(
    id,
    next
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] | ID текущей услуги | defaults to undefined|
| **next** | [**boolean**] | Получить следующую услугу | (optional) defaults to undefined|


### Return type

**DsScenarioFeedItemSerializer**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**400** | Bad Request |  -  |
|**404** | Not Found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **scenariosGet**
> Array<DsScenarioListItemSerializer> scenariosGet()

Доступно без авторизации. Если передан JWT, заполняются is_liked и is_creator.

### Example

```typescript
import {
    ScenariosApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new ScenariosApi(configuration);

let search: string; //Фильтр по названию (optional) (default to undefined)
let maxHours: number; //Максимальная длительность использования, ч (optional) (default to undefined)

const { status, data } = await apiInstance.scenariosGet(
    search,
    maxHours
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **search** | [**string**] | Фильтр по названию | (optional) defaults to undefined|
| **maxHours** | [**number**] | Максимальная длительность использования, ч | (optional) defaults to undefined|


### Return type

**Array<DsScenarioListItemSerializer>**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **scenariosIdDelete**
> DsScenarioDeleteResponse scenariosIdDelete()

Меняет статус на deleted (SQL UPDATE, без каскадного удаления). Создатель удаляет свои услуги, модератор — любые.

### Example

```typescript
import {
    ScenariosApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new ScenariosApi(configuration);

let id: number; //ID услуги (default to undefined)

const { status, data } = await apiInstance.scenariosIdDelete(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] | ID услуги | defaults to undefined|


### Return type

**DsScenarioDeleteResponse**

### Authorization

[BearerAuth](../README.md#BearerAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**400** | Bad Request |  -  |
|**401** | Unauthorized |  -  |
|**403** | Forbidden |  -  |
|**404** | Not Found |  -  |
|**409** | Conflict |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **scenariosIdLikePost**
> DsScenarioLikeResponse scenariosIdLikePost(like)

like=1 ставит лайк текущего пользователя, like=0 отменяет.

### Example

```typescript
import {
    ScenariosApi,
    Configuration,
    DsScenarioLikeRequest
} from './api';

const configuration = new Configuration();
const apiInstance = new ScenariosApi(configuration);

let id: number; //ID услуги (default to undefined)
let like: DsScenarioLikeRequest; //1 — поставить, 0 — отменить

const { status, data } = await apiInstance.scenariosIdLikePost(
    id,
    like
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **like** | **DsScenarioLikeRequest**| 1 — поставить, 0 — отменить | |
| **id** | [**number**] | ID услуги | defaults to undefined|


### Return type

**DsScenarioLikeResponse**

### Authorization

[BearerAuth](../README.md#BearerAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**400** | Bad Request |  -  |
|**401** | Unauthorized |  -  |
|**404** | Not Found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **scenariosIdPublishPut**
> DsScenarioDraftDetailSerializer scenariosIdPublishPut(data)

Меняет статус draft → published. Доступно только создателю. Для гостя — 401.

### Example

```typescript
import {
    ScenariosApi,
    Configuration,
    DsScenarioPublishRequest
} from './api';

const configuration = new Configuration();
const apiInstance = new ScenariosApi(configuration);

let id: number; //ID черновика (default to undefined)
let data: DsScenarioPublishRequest; //Описание и поля по теме

const { status, data } = await apiInstance.scenariosIdPublishPut(
    id,
    data
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **data** | **DsScenarioPublishRequest**| Описание и поля по теме | |
| **id** | [**number**] | ID черновика | defaults to undefined|


### Return type

**DsScenarioDraftDetailSerializer**

### Authorization

[BearerAuth](../README.md#BearerAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**400** | Bad Request |  -  |
|**401** | Unauthorized |  -  |
|**403** | Forbidden |  -  |
|**404** | Not Found |  -  |
|**409** | Conflict |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **scenariosPost**
> DsScenarioDraftResponse scenariosPost()

Принимает multipart/form-data. Файлы image и video сохраняются в MinIO, создатель берётся из JWT.

### Example

```typescript
import {
    ScenariosApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new ScenariosApi(configuration);

let scenarioTitle: string; //Название услуги (1-24 символа) (optional) (default to undefined)
let image: File; //Изображение (optional) (default to undefined)
let video: File; //Видео (optional) (default to undefined)

const { status, data } = await apiInstance.scenariosPost(
    scenarioTitle,
    image,
    video
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **scenarioTitle** | [**string**] | Название услуги (1-24 символа) | (optional) defaults to undefined|
| **image** | [**File**] | Изображение | (optional) defaults to undefined|
| **video** | [**File**] | Видео | (optional) defaults to undefined|


### Return type

**DsScenarioDraftResponse**

### Authorization

[BearerAuth](../README.md#BearerAuth)

### HTTP request headers

 - **Content-Type**: multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**201** | Created |  -  |
|**400** | Bad Request |  -  |
|**401** | Unauthorized |  -  |
|**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

