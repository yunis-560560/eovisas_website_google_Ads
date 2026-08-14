import { queryParams, type QueryParams, validateParameters } from './../../../wayfinder'

/**
 * @see \App\Http\Controllers\Backend\UserController::storeorupdate
 * @see app/Http/Controllers/Backend/UserController.php:61
 * @route /admin/manage/{usertype}/create/{uuid?}
 */
export const storeorupdate = (args: { usertype: string | number, uuid?: string | number } | [usertype: string | number, uuid: string | number], options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: storeorupdate.url(args, options),
    method: 'post',
})

storeorupdate.definition = {
    methods: ['post'],
    url: '\/admin\/manage\/{usertype}\/create\/{uuid?}',
}

/**
 * @see \App\Http\Controllers\Backend\UserController::storeorupdate
 * @see app/Http/Controllers/Backend/UserController.php:61
 * @route /admin/manage/{usertype}/create/{uuid?}
 */
storeorupdate.url = (args: { usertype: string | number, uuid?: string | number } | [usertype: string | number, uuid: string | number], options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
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

    return storeorupdate.definition.url
            .replace('{usertype}', parsedArgs.usertype.toString())
            .replace('{uuid?}', parsedArgs.uuid?.toString() ?? '')
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Backend\UserController::storeorupdate
 * @see app/Http/Controllers/Backend/UserController.php:61
 * @route /admin/manage/{usertype}/create/{uuid?}
 */
storeorupdate.post = (args: { usertype: string | number, uuid?: string | number } | [usertype: string | number, uuid: string | number], options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: storeorupdate.url(args, options),
    method: 'post',
})

export default storeorupdate
