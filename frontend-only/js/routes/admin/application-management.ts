import { queryParams, type QueryParams } from './../../wayfinder'

/**
 * @see \App\Http\Controllers\Backend\ApplicationManagementController::applicationManagement
 * @see app/Http/Controllers/Backend/ApplicationManagementController.php:13
 * @route /admin/application-management
 */
export const applicationManagement = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: applicationManagement.url(options),
    method: 'get',
})

applicationManagement.definition = {
    methods: ['get','head'],
    url: '\/admin\/application-management',
}

/**
 * @see \App\Http\Controllers\Backend\ApplicationManagementController::applicationManagement
 * @see app/Http/Controllers/Backend/ApplicationManagementController.php:13
 * @route /admin/application-management
 */
applicationManagement.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return applicationManagement.definition.url + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Backend\ApplicationManagementController::applicationManagement
 * @see app/Http/Controllers/Backend/ApplicationManagementController.php:13
 * @route /admin/application-management
 */
applicationManagement.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: applicationManagement.url(options),
    method: 'get',
})

/**
 * @see \App\Http\Controllers\Backend\ApplicationManagementController::applicationManagement
 * @see app/Http/Controllers/Backend/ApplicationManagementController.php:13
 * @route /admin/application-management
 */
applicationManagement.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: applicationManagement.url(options),
    method: 'head',
})

export default applicationManagement
