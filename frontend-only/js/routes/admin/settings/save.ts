import { queryParams, type QueryParams } from './../../../wayfinder'

/**
 * @see \App\Http\Controllers\Backend\SettingsController::save
 * @see app/Http/Controllers/Backend/SettingsController.php:65
 * @route /admin/email-settings
 */
export const save = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: save.url(options),
    method: 'post',
})

save.definition = {
    methods: ['post'],
    url: '\/admin\/email-settings',
}

/**
 * @see \App\Http\Controllers\Backend\SettingsController::save
 * @see app/Http/Controllers/Backend/SettingsController.php:65
 * @route /admin/email-settings
 */
save.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return save.definition.url + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Backend\SettingsController::save
 * @see app/Http/Controllers/Backend/SettingsController.php:65
 * @route /admin/email-settings
 */
save.post = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: save.url(options),
    method: 'post',
})

export default save
