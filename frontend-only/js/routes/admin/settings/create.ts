import { queryParams, type QueryParams } from './../../../wayfinder'

/**
 * @see \App\Http\Controllers\Backend\SettingsController::create
 * @see app/Http/Controllers/Backend/SettingsController.php:22
 * @route /admin/settings
 */
export const create = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ['get','head'],
    url: '\/admin\/settings',
}

/**
 * @see \App\Http\Controllers\Backend\SettingsController::create
 * @see app/Http/Controllers/Backend/SettingsController.php:22
 * @route /admin/settings
 */
create.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return create.definition.url + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Backend\SettingsController::create
 * @see app/Http/Controllers/Backend/SettingsController.php:22
 * @route /admin/settings
 */
create.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: create.url(options),
    method: 'get',
})

/**
 * @see \App\Http\Controllers\Backend\SettingsController::create
 * @see app/Http/Controllers/Backend/SettingsController.php:22
 * @route /admin/settings
 */
create.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: create.url(options),
    method: 'head',
})

export default create
