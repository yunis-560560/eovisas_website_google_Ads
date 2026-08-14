import { queryParams, type QueryParams } from './../../wayfinder'

/**
 * @see \App\Http\Controllers\Backend\CountryController::countryEditBasic
 * @see app/Http/Controllers/Backend/CountryController.php:210
 * @route /admin/country/{id}/basic
 */
export const countryEditBasic = (args: { id: string | number } | [id: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: countryEditBasic.url(args, options),
    method: 'post',
})

countryEditBasic.definition = {
    methods: ['post'],
    url: '\/admin\/country\/{id}\/basic',
}

/**
 * @see \App\Http\Controllers\Backend\CountryController::countryEditBasic
 * @see app/Http/Controllers/Backend/CountryController.php:210
 * @route /admin/country/{id}/basic
 */
countryEditBasic.url = (args: { id: string | number } | [id: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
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

    return countryEditBasic.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Backend\CountryController::countryEditBasic
 * @see app/Http/Controllers/Backend/CountryController.php:210
 * @route /admin/country/{id}/basic
 */
countryEditBasic.post = (args: { id: string | number } | [id: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: countryEditBasic.url(args, options),
    method: 'post',
})

export default countryEditBasic
