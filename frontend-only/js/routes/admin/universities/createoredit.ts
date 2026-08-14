import { queryParams, type QueryParams, validateParameters } from './../../../wayfinder'

/**
 * @see \App\Http\Controllers\Backend\UniversityController::createoredit
 * @see app/Http/Controllers/Backend/UniversityController.php:48
 * @route /admin/universities/add-edit/{uuid?}
 */
export const createoredit = (args?: { uuid?: string | number } | [uuid: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: createoredit.url(args, options),
    method: 'get',
})

createoredit.definition = {
    methods: ['get','head'],
    url: '\/admin\/universities\/add-edit\/{uuid?}',
}

/**
 * @see \App\Http\Controllers\Backend\UniversityController::createoredit
 * @see app/Http/Controllers/Backend/UniversityController.php:48
 * @route /admin/universities/add-edit/{uuid?}
 */
createoredit.url = (args?: { uuid?: string | number } | [uuid: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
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

    return createoredit.definition.url
            .replace('{uuid?}', parsedArgs.uuid?.toString() ?? '')
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Backend\UniversityController::createoredit
 * @see app/Http/Controllers/Backend/UniversityController.php:48
 * @route /admin/universities/add-edit/{uuid?}
 */
createoredit.get = (args?: { uuid?: string | number } | [uuid: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: createoredit.url(args, options),
    method: 'get',
})

/**
 * @see \App\Http\Controllers\Backend\UniversityController::createoredit
 * @see app/Http/Controllers/Backend/UniversityController.php:48
 * @route /admin/universities/add-edit/{uuid?}
 */
createoredit.head = (args?: { uuid?: string | number } | [uuid: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: createoredit.url(args, options),
    method: 'head',
})

export default createoredit
