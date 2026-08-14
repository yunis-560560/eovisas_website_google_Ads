import createoredit from './createoredit'
import storeorupdate from './storeorupdate'
import deleteMethod from './delete'
import { queryParams, type QueryParams } from './../../../wayfinder'

/**
 * @see \App\Http\Controllers\Backend\UserController::index
 * @see app/Http/Controllers/Backend/UserController.php:25
 * @route /admin/manage/{usertype}
 */
export const index = (args: { usertype: string | number } | [usertype: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: index.url(args, options),
    method: 'get',
})

index.definition = {
    methods: ['get','head'],
    url: '\/admin\/manage\/{usertype}',
}

/**
 * @see \App\Http\Controllers\Backend\UserController::index
 * @see app/Http/Controllers/Backend/UserController.php:25
 * @route /admin/manage/{usertype}
 */
index.url = (args: { usertype: string | number } | [usertype: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { usertype: args }
    }

    if (Array.isArray(args)) {
        args = {
            usertype: args[0],
        }
    }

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
 * @route /admin/manage/{usertype}
 */
index.get = (args: { usertype: string | number } | [usertype: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: index.url(args, options),
    method: 'get',
})

/**
 * @see \App\Http\Controllers\Backend\UserController::index
 * @see app/Http/Controllers/Backend/UserController.php:25
 * @route /admin/manage/{usertype}
 */
index.head = (args: { usertype: string | number } | [usertype: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: index.url(args, options),
    method: 'head',
})

const users = {
    index,
    createoredit,
    storeorupdate,
    delete: deleteMethod,
}

export default users
