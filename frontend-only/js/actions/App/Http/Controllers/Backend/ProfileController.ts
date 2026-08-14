import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Backend\ProfileController::userProfile
 * @see app/Http/Controllers/Backend/ProfileController.php:20
 * @route '/my-profile'
 */
export const userProfile = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: userProfile.url(options),
    method: 'get',
})

userProfile.definition = {
    methods: ["get","head"],
    url: '/my-profile',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Backend\ProfileController::userProfile
 * @see app/Http/Controllers/Backend/ProfileController.php:20
 * @route '/my-profile'
 */
userProfile.url = (options?: RouteQueryOptions) => {
    return userProfile.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Backend\ProfileController::userProfile
 * @see app/Http/Controllers/Backend/ProfileController.php:20
 * @route '/my-profile'
 */
userProfile.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: userProfile.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Backend\ProfileController::userProfile
 * @see app/Http/Controllers/Backend/ProfileController.php:20
 * @route '/my-profile'
 */
userProfile.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: userProfile.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Backend\ProfileController::index
 * @see app/Http/Controllers/Backend/ProfileController.php:13
 * @route '/admin/profile'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/admin/profile',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Backend\ProfileController::index
 * @see app/Http/Controllers/Backend/ProfileController.php:13
 * @route '/admin/profile'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Backend\ProfileController::index
 * @see app/Http/Controllers/Backend/ProfileController.php:13
 * @route '/admin/profile'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Backend\ProfileController::index
 * @see app/Http/Controllers/Backend/ProfileController.php:13
 * @route '/admin/profile'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})
const ProfileController = { userProfile, index }

export default ProfileController
