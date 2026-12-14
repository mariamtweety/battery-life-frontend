# AuthApi

All URIs are relative to *http://localhost:8080/api*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**usersLoginPost**](#usersloginpost) | **POST** /users/login | Аутентификация по логину и паролю|
|[**usersLogoutPost**](#userslogoutpost) | **POST** /users/logout | Деавторизация|

# **usersLoginPost**
> DsAuthResponse usersLoginPost(credentials)

Проверяет пароль и выдаёт JWT. Токен также сохраняется в cookie access_token.

### Example

```typescript
import {
    AuthApi,
    Configuration,
    DsUserLoginRequest
} from './api';

const configuration = new Configuration();
const apiInstance = new AuthApi(configuration);

let credentials: DsUserLoginRequest; //Логин и пароль

const { status, data } = await apiInstance.usersLoginPost(
    credentials
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **credentials** | **DsUserLoginRequest**| Логин и пароль | |


### Return type

**DsAuthResponse**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**400** | Bad Request |  -  |
|**401** | Unauthorized |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **usersLogoutPost**
> DsMessageResponse usersLogoutPost()

Добавляет JWT в blacklist Redis до истечения токена и удаляет сессию.

### Example

```typescript
import {
    AuthApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new AuthApi(configuration);

const { status, data } = await apiInstance.usersLogoutPost();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**DsMessageResponse**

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

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

