import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Backend\SettingsController::create
 * @see app/Http/Controllers/Backend/SettingsController.php:22
 * @route '/admin/settings'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/admin/settings',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Backend\SettingsController::create
 * @see app/Http/Controllers/Backend/SettingsController.php:22
 * @route '/admin/settings'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Backend\SettingsController::create
 * @see app/Http/Controllers/Backend/SettingsController.php:22
 * @route '/admin/settings'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Backend\SettingsController::create
 * @see app/Http/Controllers/Backend/SettingsController.php:22
 * @route '/admin/settings'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Backend\SettingsController::storeorupdate
 * @see app/Http/Controllers/Backend/SettingsController.php:65
 * @route '/admin/email-settings'
 */
export const storeorupdate = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeorupdate.url(options),
    method: 'post',
})

storeorupdate.definition = {
    methods: ["post"],
    url: '/admin/email-settings',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Backend\SettingsController::storeorupdate
 * @see app/Http/Controllers/Backend/SettingsController.php:65
 * @route '/admin/email-settings'
 */
storeorupdate.url = (options?: RouteQueryOptions) => {
    return storeorupdate.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Backend\SettingsController::storeorupdate
 * @see app/Http/Controllers/Backend/SettingsController.php:65
 * @route '/admin/email-settings'
 */
storeorupdate.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeorupdate.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Backend\SettingsController::globalSettings
 * @see app/Http/Controllers/Backend/SettingsController.php:148
 * @route '/admin/global-settings'
 */
export const globalSettings = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: globalSettings.url(options),
    method: 'post',
})

globalSettings.definition = {
    methods: ["post"],
    url: '/admin/global-settings',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Backend\SettingsController::globalSettings
 * @see app/Http/Controllers/Backend/SettingsController.php:148
 * @route '/admin/global-settings'
 */
globalSettings.url = (options?: RouteQueryOptions) => {
    return globalSettings.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Backend\SettingsController::globalSettings
 * @see app/Http/Controllers/Backend/SettingsController.php:148
 * @route '/admin/global-settings'
 */
globalSettings.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: globalSettings.url(options),
    method: 'post',
})
const SettingsController = { create, storeorupdate, globalSettings }

export default SettingsController
