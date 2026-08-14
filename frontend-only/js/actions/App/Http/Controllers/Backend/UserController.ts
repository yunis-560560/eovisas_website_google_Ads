import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults, validateParameters } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Backend\UserController::index
 * @see app/Http/Controllers/Backend/UserController.php:25
 * @route '/admin/manage/{usertype}'
 */
export const index = (args: { usertype: string | number } | [usertype: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(args, options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/admin/manage/{usertype}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Backend\UserController::index
 * @see app/Http/Controllers/Backend/UserController.php:25
 * @route '/admin/manage/{usertype}'
 */
index.url = (args: { usertype: string | number } | [usertype: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { usertype: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    usertype: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        usertype: args.usertype,
                }

    return index.definition.url
            .replace('{usertype}', parsedArgs.usertype.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Backend\UserController::index
 * @see app/Http/Controllers/Backend/UserController.php:25
 * @route '/admin/manage/{usertype}'
 */
index.get = (args: { usertype: string | number } | [usertype: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Backend\UserController::index
 * @see app/Http/Controllers/Backend/UserController.php:25
 * @route '/admin/manage/{usertype}'
 */
index.head = (args: { usertype: string | number } | [usertype: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Backend\UserController::createoredit
 * @see app/Http/Controllers/Backend/UserController.php:48
 * @route '/admin/manage/{usertype}/create/{uuid?}'
 */
export const createoredit = (args: { usertype: string | number, uuid?: string | number } | [usertype: string | number, uuid: string | number ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: createoredit.url(args, options),
    method: 'get',
})

createoredit.definition = {
    methods: ["get","head"],
    url: '/admin/manage/{usertype}/create/{uuid?}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Backend\UserController::createoredit
 * @see app/Http/Controllers/Backend/UserController.php:48
 * @route '/admin/manage/{usertype}/create/{uuid?}'
 */
createoredit.url = (args: { usertype: string | number, uuid?: string | number } | [usertype: string | number, uuid: string | number ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
                    usertype: args[0],
                    uuid: args[1],
                }
    }

    args = applyUrlDefaults(args)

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
 * @route '/admin/manage/{usertype}/create/{uuid?}'
 */
createoredit.get = (args: { usertype: string | number, uuid?: string | number } | [usertype: string | number, uuid: string | number ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: createoredit.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Backend\UserController::createoredit
 * @see app/Http/Controllers/Backend/UserController.php:48
 * @route '/admin/manage/{usertype}/create/{uuid?}'
 */
createoredit.head = (args: { usertype: string | number, uuid?: string | number } | [usertype: string | number, uuid: string | number ], options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: createoredit.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Backend\UserController::storeorupdate
 * @see app/Http/Controllers/Backend/UserController.php:61
 * @route '/admin/manage/{usertype}/create/{uuid?}'
 */
export const storeorupdate = (args: { usertype: string | number, uuid?: string | number } | [usertype: string | number, uuid: string | number ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeorupdate.url(args, options),
    method: 'post',
})

storeorupdate.definition = {
    methods: ["post"],
    url: '/admin/manage/{usertype}/create/{uuid?}',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Backend\UserController::storeorupdate
 * @see app/Http/Controllers/Backend/UserController.php:61
 * @route '/admin/manage/{usertype}/create/{uuid?}'
 */
storeorupdate.url = (args: { usertype: string | number, uuid?: string | number } | [usertype: string | number, uuid: string | number ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
                    usertype: args[0],
                    uuid: args[1],
                }
    }

    args = applyUrlDefaults(args)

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
 * @route '/admin/manage/{usertype}/create/{uuid?}'
 */
storeorupdate.post = (args: { usertype: string | number, uuid?: string | number } | [usertype: string | number, uuid: string | number ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeorupdate.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Backend\UserController::deleteMethod
 * @see app/Http/Controllers/Backend/UserController.php:96
 * @route '/admin/manage/{usertype}/create/{uuid?}'
 */
export const deleteMethod = (args: { usertype: string | number, uuid?: string | number } | [usertype: string | number, uuid: string | number ], options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: deleteMethod.url(args, options),
    method: 'delete',
})

deleteMethod.definition = {
    methods: ["delete"],
    url: '/admin/manage/{usertype}/create/{uuid?}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Backend\UserController::deleteMethod
 * @see app/Http/Controllers/Backend/UserController.php:96
 * @route '/admin/manage/{usertype}/create/{uuid?}'
 */
deleteMethod.url = (args: { usertype: string | number, uuid?: string | number } | [usertype: string | number, uuid: string | number ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
                    usertype: args[0],
                    uuid: args[1],
                }
    }

    args = applyUrlDefaults(args)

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
 * @route '/admin/manage/{usertype}/create/{uuid?}'
 */
deleteMethod.delete = (args: { usertype: string | number, uuid?: string | number } | [usertype: string | number, uuid: string | number ], options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: deleteMethod.url(args, options),
    method: 'delete',
})
const UserController = { index, createoredit, storeorupdate, deleteMethod, delete: deleteMethod }

export default UserController
