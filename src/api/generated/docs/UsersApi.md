# UsersApi

All URIs are relative to *http://localhost:8080/api*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**usersMeGet**](#usersmeget) | **GET** /users/me | Текущий пользователь|
|[**usersRegisterPost**](#usersregisterpost) | **POST** /users/register | Регистрация пользователя|

# **usersMeGet**
> DsBatteryAppUser usersMeGet()

Возвращает пользователя, которому принадлежит переданный JWT.

### Example

```typescript
import {
    UsersApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new UsersApi(configuration);

const { status, data } = await apiInstance.usersMeGet();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**DsBatteryAppUser**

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

# **usersRegisterPost**
> DsBatteryAppUser usersRegisterPost(user)

Создаёт пользователя. Роль назначается на бэкенде (user), is_moderator с клиента не принимается.

### Example

```typescript
import {
    UsersApi,
    Configuration,
    DsUserRegisterRequest
} from './api';

const configuration = new Configuration();
const apiInstance = new UsersApi(configuration);

let user: DsUserRegisterRequest; //Логин и пароль

const { status, data } = await apiInstance.usersRegisterPost(
    user
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **user** | **DsUserRegisterRequest**| Логин и пароль | |


### Return type

**DsBatteryAppUser**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**201** | Created |  -  |
|**400** | Bad Request |  -  |
|**409** | Conflict |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

