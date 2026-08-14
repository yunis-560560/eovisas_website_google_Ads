import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Frontend\APIController::getCountries
 * @see app/Http/Controllers/Frontend/APIController.php:10
 * @route '/ajax/countries'
 */
export const getCountries = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: getCountries.url(options),
    method: 'get',
})

getCountries.definition = {
    methods: ["get","head"],
    url: '/ajax/countries',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Frontend\APIController::getCountries
 * @see app/Http/Controllers/Frontend/APIController.php:10
 * @route '/ajax/countries'
 */
getCountries.url = (options?: RouteQueryOptions) => {
    return getCountries.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Frontend\APIController::getCountries
 * @see app/Http/Controllers/Frontend/APIController.php:10
 * @route '/ajax/countries'
 */
getCountries.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: getCountries.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Frontend\APIController::getCountries
 * @see app/Http/Controllers/Frontend/APIController.php:10
 * @route '/ajax/countries'
 */
getCountries.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: getCountries.url(options),
    method: 'head',
})
const APIController = { getCountries }

export default APIController
