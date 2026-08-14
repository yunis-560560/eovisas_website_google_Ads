import { queryParams, type QueryParams } from './../../wayfinder'

/**
 * @see \App\Http\Controllers\Backend\CountryController::countryStore
 * @see app/Http/Controllers/Backend/CountryController.php:139
 * @route /admin/country
 */
export const countryStore = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: countryStore.url(options),
    method: 'post',
})

countryStore.definition = {
    methods: ['post'],
    url: '\/admin\/country',
}

/**
 * @see \App\Http\Controllers\Backend\CountryController::countryStore
 * @see app/Http/Controllers/Backend/CountryController.php:139
 * @route /admin/country
 */
countryStore.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return countryStore.definition.url + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Backend\CountryController::countryStore
 * @see app/Http/Controllers/Backend/CountryController.php:139
 * @route /admin/country
 */
countryStore.post = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: countryStore.url(options),
    method: 'post',
})

export default countryStore
