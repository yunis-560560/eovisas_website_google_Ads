import { queryParams, type QueryParams, validateParameters } from './../../../wayfinder'

/**
 * @see \App\Http\Controllers\Backend\UniversityController::storeorupdate
 * @see app/Http/Controllers/Backend/UniversityController.php:69
 * @route /admin/universities/add-edit/{uuid?}
 */
export const storeorupdate = (args?: { uuid?: string | number } | [uuid: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: storeorupdate.url(args, options),
    method: 'post',
})

storeorupdate.definition = {
    methods: ['post'],
    url: '\/admin\/universities\/add-edit\/{uuid?}',
}

/**
 * @see \App\Http\Controllers\Backend\UniversityController::storeorupdate
 * @see app/Http/Controllers/Backend/UniversityController.php:69
 * @route /admin/universities/add-edit/{uuid?}
 */
storeorupdate.url = (args?: { uuid?: string | number } | [uuid: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { uuid: args }
    }

    if (Array.isArray(args)) {
        args = {
            uuid: args[0],
        }
    }

    validateParameters(args, [
        "uuid",
   ])

    const parsedArgs = {
        uuid: args?.uuid,
    }

    return storeorupdate.definition.url
            .replace('{uuid?}', parsedArgs.uuid?.toString() ?? '')
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Backend\UniversityController::storeorupdate
 * @see app/Http/Controllers/Backend/UniversityController.php:69
 * @route /admin/universities/add-edit/{uuid?}
 */
storeorupdate.post = (args?: { uuid?: string | number } | [uuid: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: storeorupdate.url(args, options),
    method: 'post',
})

export default storeorupdate
