import { queryParams, type QueryParams } from './../../wayfinder'

/**
 * @see \App\Http\Controllers\Backend\CountryController::country
 * @see app/Http/Controllers/Backend/CountryController.php:26
 * @route /admin/country
 */
export const country = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: country.url(options),
    method: 'get',
})

country.definition = {
    methods: ['get','head'],
    url: '\/admin\/country',
}

/**
 * @see \App\Http\Controllers\Backend\CountryController::country
 * @see app/Http/Controllers/Backend/CountryController.php:26
 * @route /admin/country
 */
country.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return country.definition.url + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Backend\CountryController::country
 * @see app/Http/Controllers/Backend/CountryController.php:26
 * @route /admin/country
 */
country.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: country.url(options),
    method: 'get',
})

/**
 * @see \App\Http\Controllers\Backend\CountryController::country
 * @see app/Http/Controllers/Backend/CountryController.php:26
 * @route /admin/country
 */
country.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: country.url(options),
    method: 'head',
})

export default country
