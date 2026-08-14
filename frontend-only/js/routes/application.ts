import { queryParams, type QueryParams } from './../wayfinder'

/**
 * @see \App\Http\Controllers\Frontend\ProcessApplicationController::application
 * @see app/Http/Controllers/Frontend/ProcessApplicationController.php:127
 * @route /application/{applicationToken}
 */
export const application = (args: { applicationToken: string | number } | [applicationToken: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: application.url(args, options),
    method: 'get',
})

application.definition = {
    methods: ['get','head'],
    url: '\/application\/{applicationToken}',
}

/**
 * @see \App\Http\Controllers\Frontend\ProcessApplicationController::application
 * @see app/Http/Controllers/Frontend/ProcessApplicationController.php:127
 * @route /application/{applicationToken}
 */
application.url = (args: { applicationToken: string | number } | [applicationToken: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { applicationToken: args }
    }

    if (Array.isArray(args)) {
        args = {
            applicationToken: args[0],
        }
    }

    const parsedArgs = {
        applicationToken: args.applicationToken,
    }

    return application.definition.url
            .replace('{applicationToken}', parsedArgs.applicationToken.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Frontend\ProcessApplicationController::application
 * @see app/Http/Controllers/Frontend/ProcessApplicationController.php:127
 * @route /application/{applicationToken}
 */
application.get = (args: { applicationToken: string | number } | [applicationToken: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: application.url(args, options),
    method: 'get',
})

/**
 * @see \App\Http\Controllers\Frontend\ProcessApplicationController::application
 * @see app/Http/Controllers/Frontend/ProcessApplicationController.php:127
 * @route /application/{applicationToken}
 */
application.head = (args: { applicationToken: string | number } | [applicationToken: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: application.url(args, options),
    method: 'head',
})

export default application
