import { queryParams, type QueryParams } from './../../wayfinder'

/**
 * @see \App\Http\Controllers\Backend\ProfileController::profile
 * @see app/Http/Controllers/Backend/ProfileController.php:12
 * @route /admin/profile
 */
export const profile = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: profile.url(options),
    method: 'get',
})

profile.definition = {
    methods: ['get','head'],
    url: '\/admin\/profile',
}

/**
 * @see \App\Http\Controllers\Backend\ProfileController::profile
 * @see app/Http/Controllers/Backend/ProfileController.php:12
 * @route /admin/profile
 */
profile.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return profile.definition.url + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Backend\ProfileController::profile
 * @see app/Http/Controllers/Backend/ProfileController.php:12
 * @route /admin/profile
 */
profile.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: profile.url(options),
    method: 'get',
})

/**
 * @see \App\Http\Controllers\Backend\ProfileController::profile
 * @see app/Http/Controllers/Backend/ProfileController.php:12
 * @route /admin/profile
 */
profile.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: profile.url(options),
    method: 'head',
})

export default profile
