import { queryParams, type QueryParams } from './../../wayfinder'

/**
 * @see \App\Http\Controllers\Backend\CountryController::countryEdit
 * @see app/Http/Controllers/Backend/CountryController.php:185
 * @route /admin/country/{id}
 */
export const countryEdit = (args: { id: string | number } | [id: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: countryEdit.url(args, options),
    method: 'get',
})

countryEdit.definition = {
    methods: ['get','head'],
    url: '\/admin\/country\/{id}',
}

/**
 * @see \App\Http\Controllers\Backend\CountryController::countryEdit
 * @see app/Http/Controllers/Backend/CountryController.php:185
 * @route /admin/country/{id}
 */
countryEdit.url = (args: { id: string | number } | [id: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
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

    return countryEdit.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Backend\CountryController::countryEdit
 * @see app/Http/Controllers/Backend/CountryController.php:185
 * @route /admin/country/{id}
 */
countryEdit.get = (args: { id: string | number } | [id: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: countryEdit.url(args, options),
    method: 'get',
})

/**
 * @see \App\Http\Controllers\Backend\CountryController::countryEdit
 * @see app/Http/Controllers/Backend/CountryController.php:185
 * @route /admin/country/{id}
 */
countryEdit.head = (args: { id: string | number } | [id: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: countryEdit.url(args, options),
    method: 'head',
})

export default countryEdit
