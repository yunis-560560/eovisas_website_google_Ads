import { queryParams, type QueryParams } from './../../wayfinder'

/**
 * @see \App\Http\Controllers\Backend\SettingsController::globalSettings
 * @see app/Http/Controllers/Backend/SettingsController.php:148
 * @route /admin/global-settings
 */
export const globalSettings = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: globalSettings.url(options),
    method: 'post',
})

globalSettings.definition = {
    methods: ['post'],
    url: '\/admin\/global-settings',
}

/**
 * @see \App\Http\Controllers\Backend\SettingsController::globalSettings
 * @see app/Http/Controllers/Backend/SettingsController.php:148
 * @route /admin/global-settings
 */
globalSettings.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return globalSettings.definition.url + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Backend\SettingsController::globalSettings
 * @see app/Http/Controllers/Backend/SettingsController.php:148
 * @route /admin/global-settings
 */
globalSettings.post = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: globalSettings.url(options),
    method: 'post',
})

export default globalSettings
