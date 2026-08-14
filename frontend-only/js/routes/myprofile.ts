import { queryParams, type QueryParams } from './../wayfinder'

/**
 * @see \App\Http\Controllers\Backend\ProfileController::myprofile
 * @see app/Http/Controllers/Backend/ProfileController.php:19
 * @route /my-profile
 */
export const myprofile = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: myprofile.url(options),
    method: 'get',
})

myprofile.definition = {
    methods: ['get','head'],
    url: '\/my-profile',
}

/**
 * @see \App\Http\Controllers\Backend\ProfileController::myprofile
 * @see app/Http/Controllers/Backend/ProfileController.php:19
 * @route /my-profile
 */
myprofile.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return myprofile.definition.url + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Backend\ProfileController::myprofile
 * @see app/Http/Controllers/Backend/ProfileController.php:19
 * @route /my-profile
 */
myprofile.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: myprofile.url(options),
    method: 'get',
})

/**
 * @see \App\Http\Controllers\Backend\ProfileController::myprofile
 * @see app/Http/Controllers/Backend/ProfileController.php:19
 * @route /my-profile
 */
myprofile.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: myprofile.url(options),
    method: 'head',
})

export default myprofile
