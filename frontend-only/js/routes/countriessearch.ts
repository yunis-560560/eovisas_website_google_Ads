import { queryParams, type QueryParams } from './../wayfinder'

/**
 * @see \App\Http\Controllers\Frontend\CountryController::countriessearch
 * @see app/Http/Controllers/Frontend/CountryController.php:46
 * @route /countries
 */
export const countriessearch = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: countriessearch.url(options),
    method: 'get',
})

countriessearch.definition = {
    methods: ['get','head'],
    url: '\/countries',
}

/**
 * @see \App\Http\Controllers\Frontend\CountryController::countriessearch
 * @see app/Http/Controllers/Frontend/CountryController.php:46
 * @route /countries
 */
countriessearch.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return countriessearch.definition.url + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Frontend\CountryController::countriessearch
 * @see app/Http/Controllers/Frontend/CountryController.php:46
 * @route /countries
 */
countriessearch.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: countriessearch.url(options),
    method: 'get',
})

/**
 * @see \App\Http\Controllers\Frontend\CountryController::countriessearch
 * @see app/Http/Controllers/Frontend/CountryController.php:46
 * @route /countries
 */
countriessearch.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: countriessearch.url(options),
    method: 'head',
})

export default countriessearch
