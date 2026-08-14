import { queryParams, type QueryParams } from './../../wayfinder'

/**
 * @see \App\Http\Controllers\Frontend\StudentApplicationProcess::application
 * @see app/Http/Controllers/Frontend/StudentApplicationProcess.php:107
 * @route /course-application/{token}
 */
export const application = (args: { token: string | number } | [token: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: application.url(args, options),
    method: 'get',
})

application.definition = {
    methods: ['get','head'],
    url: '\/course-application\/{token}',
}

/**
 * @see \App\Http\Controllers\Frontend\StudentApplicationProcess::application
 * @see app/Http/Controllers/Frontend/StudentApplicationProcess.php:107
 * @route /course-application/{token}
 */
application.url = (args: { token: string | number } | [token: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { token: args }
    }

    if (Array.isArray(args)) {
        args = {
            token: args[0],
        }
    }

    const parsedArgs = {
        token: args.token,
    }

    return application.definition.url
            .replace('{token}', parsedArgs.token.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Frontend\StudentApplicationProcess::application
 * @see app/Http/Controllers/Frontend/StudentApplicationProcess.php:107
 * @route /course-application/{token}
 */
application.get = (args: { token: string | number } | [token: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: application.url(args, options),
    method: 'get',
})

/**
 * @see \App\Http\Controllers\Frontend\StudentApplicationProcess::application
 * @see app/Http/Controllers/Frontend/StudentApplicationProcess.php:107
 * @route /course-application/{token}
 */
application.head = (args: { token: string | number } | [token: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: application.url(args, options),
    method: 'head',
})

export default application
