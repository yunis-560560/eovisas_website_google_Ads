import { queryParams, type QueryParams, validateParameters } from './../../../wayfinder'

/**
 * @see \App\Http\Controllers\Backend\UserController::createoredit
 * @see app/Http/Controllers/Backend/UserController.php:48
 * @route /admin/manage/{usertype}/create/{uuid?}
 */
export const createoredit = (args: { usertype: string | number, uuid?: string | number } | [usertype: string | number, uuid: string | number], options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: createoredit.url(args, options),
    method: 'get',
})

createoredit.definition = {
    methods: ['get','head'],
    url: '\/admin\/manage\/{usertype}\/create\/{uuid?}',
}

/**
 * @see \App\Http\Controllers\Backend\UserController::createoredit
 * @see app/Http/Controllers/Backend/UserController.php:48
 * @route /admin/manage/{usertype}/create/{uuid?}
 */
createoredit.url = (args: { usertype: string | number, uuid?: string | number } | [usertype: string | number, uuid: string | number], options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    if (Array.isArray(args)) {
        args = {
            usertype: args[0],
            uuid: args[1],
        }
    }

    validateParameters(args, [
        "uuid",
   ])

    const parsedArgs = {
        usertype: args.usertype,
        uuid: args.uuid,
    }

    return createoredit.definition.url
            .replace('{usertype}', parsedArgs.usertype.toString())
            .replace('{uuid?}', parsedArgs.uuid?.toString() ?? '')
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Backend\UserController::createoredit
 * @see app/Http/Controllers/Backend/UserController.php:48
 * @route /admin/manage/{usertype}/create/{uuid?}
 */
createoredit.get = (args: { usertype: string | number, uuid?: string | number } | [usertype: string | number, uuid: string | number], options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: createoredit.url(args, options),
    method: 'get',
})

/**
 * @see \App\Http\Controllers\Backend\UserController::createoredit
 * @see app/Http/Controllers/Backend/UserController.php:48
 * @route /admin/manage/{usertype}/create/{uuid?}
 */
createoredit.head = (args: { usertype: string | number, uuid?: string | number } | [usertype: string | number, uuid: string | number], options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: createoredit.url(args, options),
    method: 'head',
})

export default createoredit
