import { queryParams, type QueryParams } from './../../wayfinder'

/**
 * @see \App\Http\Controllers\Backend\CountryController::countryEditClone
 * @see app/Http/Controllers/Backend/CountryController.php:435
 * @route /admin/country/clone
 */
export const countryEditClone = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: countryEditClone.url(options),
    method: 'post',
})

countryEditClone.definition = {
    methods: ['post'],
    url: '\/admin\/country\/clone',
}

/**
 * @see \App\Http\Controllers\Backend\CountryController::countryEditClone
 * @see app/Http/Controllers/Backend/CountryController.php:435
 * @route /admin/country/clone
 */
countryEditClone.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return countryEditClone.definition.url + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Backend\CountryController::countryEditClone
 * @see app/Http/Controllers/Backend/CountryController.php:435
 * @route /admin/country/clone
 */
countryEditClone.post = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: countryEditClone.url(options),
    method: 'post',
})

export default countryEditClone
