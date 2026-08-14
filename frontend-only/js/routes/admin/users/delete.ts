import { queryParams, type QueryParams, validateParameters } from './../../../wayfinder'

/**
 * @see \App\Http\Controllers\Backend\UserController::deleteMethod
 * @see app/Http/Controllers/Backend/UserController.php:96
 * @route /admin/manage/{usertype}/create/{uuid?}
 */
export const deleteMethod = (args: { usertype: string | number, uuid?: string | number } | [usertype: string | number, uuid: string | number], options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'delete',
} => ({
    url: deleteMethod.url(args, options),
    method: 'delete',
})

deleteMethod.definition = {
    methods: ['delete'],
    url: '\/admin\/manage\/{usertype}\/create\/{uuid?}',
}

/**
 * @see \App\Http\Controllers\Backend\UserController::deleteMethod
 * @see app/Http/Controllers/Backend/UserController.php:96
 * @route /admin/manage/{usertype}/create/{uuid?}
 */
deleteMethod.url = (args: { usertype: string | number, uuid?: string | number } | [usertype: string | number, uuid: string | number], options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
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

    return deleteMethod.definition.url
            .replace('{usertype}', parsedArgs.usertype.toString())
            .replace('{uuid?}', parsedArgs.uuid?.toString() ?? '')
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Backend\UserController::deleteMethod
 * @see app/Http/Controllers/Backend/UserController.php:96
 * @route /admin/manage/{usertype}/create/{uuid?}
 */
deleteMethod.delete = (args: { usertype: string | number, uuid?: string | number } | [usertype: string | number, uuid: string | number], options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'delete',
} => ({
    url: deleteMethod.url(args, options),
    method: 'delete',
})

const deleteRoute = { deleteMethod }

export default deleteRoute
