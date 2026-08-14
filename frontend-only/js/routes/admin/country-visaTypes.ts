import { queryParams, type QueryParams } from './../../wayfinder'

/**
 * @see \App\Http\Controllers\Backend\CountryController::countryVisaTypes
 * @see app/Http/Controllers/Backend/CountryController.php:62
 * @route /admin/country/{id}/visatypes
 */
export const countryVisaTypes = (args: { id: string | number } | [id: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: countryVisaTypes.url(args, options),
    method: 'post',
})

countryVisaTypes.definition = {
    methods: ['post'],
    url: '\/admin\/country\/{id}\/visatypes',
}

/**
 * @see \App\Http\Controllers\Backend\CountryController::countryVisaTypes
 * @see app/Http/Controllers/Backend/CountryController.php:62
 * @route /admin/country/{id}/visatypes
 */
countryVisaTypes.url = (args: { id: string | number } | [id: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    if (Array.isArray(args)) {
        args = {
            id: args[0],
        }
    }

    const parsedArgs = {
        id: args.id,
    }

    return countryVisaTypes.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Backend\CountryController::countryVisaTypes
 * @see app/Http/Controllers/Backend/CountryController.php:62
 * @route /admin/country/{id}/visatypes
 */
countryVisaTypes.post = (args: { id: string | number } | [id: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: countryVisaTypes.url(args, options),
    method: 'post',
})

export default countryVisaTypes
