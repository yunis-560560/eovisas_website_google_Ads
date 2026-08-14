import { queryParams, type QueryParams, validateParameters } from './../../../wayfinder'

/**
 * @see \App\Http\Controllers\Backend\UserController::restoreMethod
 * @see app/Http/Controllers/Backend/UserController.php:96
 * @route /admin/manage/{usertype}/create/{uuid?}
 */
export const restoreMethod = (args: { usertype: string | number, uuid?: string | number } | [usertype: string | number, uuid: string | number], options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: restoreMethod.url(args, options),
    method: 'post',
})

restoreMethod.definition = {
    methods: ['post'],
    url: '\/admin\/manage\/{usertype}\/restore\/{uuid?}',
}

/**
 * @see \App\Http\Controllers\Backend\UserController::restoreMethod
 * @see app/Http/Controllers/Backend/UserController.php:96
 * @route /admin/manage/{usertype}/create/{uuid?}
 */
restoreMethod.url = (args: { usertype: string | number, uuid?: string | number } | [usertype: string | number, uuid: string | number], options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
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

    return restoreMethod.definition.url
            .replace('{usertype}', parsedArgs.usertype.toString())
            .replace('{uuid?}', parsedArgs.uuid?.toString() ?? '')
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Backend\UserController::restoreMethod
 * @see app/Http/Controllers/Backend/UserController.php:96
 * @route /admin/manage/{usertype}/create/{uuid?}
 */
restoreMethod.delete = (args: { usertype: string | number, uuid?: string | number } | [usertype: string | number, uuid: string | number], options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'delete',
} => ({
    url: restoreMethod.url(args, options),
    method: 'delete',
})

const restoreRoute = { restoreMethod }

export default restoreRoute
