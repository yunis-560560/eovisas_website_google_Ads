import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Frontend\NewsletterController::subscribe
 * @see app/Http/Controllers/Frontend/NewsletterController.php:15
 * @route '/subscribe'
 */
export const subscribe = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: subscribe.url(options),
    method: 'post',
})

subscribe.definition = {
    methods: ["post"],
    url: '/subscribe',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Frontend\NewsletterController::subscribe
 * @see app/Http/Controllers/Frontend/NewsletterController.php:15
 * @route '/subscribe'
 */
subscribe.url = (options?: RouteQueryOptions) => {
    return subscribe.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Frontend\NewsletterController::subscribe
 * @see app/Http/Controllers/Frontend/NewsletterController.php:15
 * @route '/subscribe'
 */
subscribe.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: subscribe.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Frontend\NewsletterController::verify
 * @see app/Http/Controllers/Frontend/NewsletterController.php:38
 * @route '/verify-subscriber/{token}'
 */
export const verify = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: verify.url(args, options),
    method: 'get',
})

verify.definition = {
    methods: ["get","head"],
    url: '/verify-subscriber/{token}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Frontend\NewsletterController::verify
 * @see app/Http/Controllers/Frontend/NewsletterController.php:38
 * @route '/verify-subscriber/{token}'
 */
verify.url = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { token: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    token: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        token: args.token,
                }

    return verify.definition.url
            .replace('{token}', parsedArgs.token.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Frontend\NewsletterController::verify
 * @see app/Http/Controllers/Frontend/NewsletterController.php:38
 * @route '/verify-subscriber/{token}'
 */
verify.get = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: verify.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Frontend\NewsletterController::verify
 * @see app/Http/Controllers/Frontend/NewsletterController.php:38
 * @route '/verify-subscriber/{token}'
 */
verify.head = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: verify.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Frontend\NewsletterController::index
 * @see app/Http/Controllers/Frontend/NewsletterController.php:55
 * @route '/admin/subscriber'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/admin/subscriber',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Frontend\NewsletterController::index
 * @see app/Http/Controllers/Frontend/NewsletterController.php:55
 * @route '/admin/subscriber'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Frontend\NewsletterController::index
 * @see app/Http/Controllers/Frontend/NewsletterController.php:55
 * @route '/admin/subscriber'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Frontend\NewsletterController::index
 * @see app/Http/Controllers/Frontend/NewsletterController.php:55
 * @route '/admin/subscriber'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Frontend\NewsletterController::checklists
 * @see app/Http/Controllers/Frontend/NewsletterController.php:66
 * @route '/admin/checklists'
 */
export const checklists = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: checklists.url(options),
    method: 'get',
})

checklists.definition = {
    methods: ["get","head"],
    url: '/admin/checklists',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Frontend\NewsletterController::checklists
 * @see app/Http/Controllers/Frontend/NewsletterController.php:66
 * @route '/admin/checklists'
 */
checklists.url = (options?: RouteQueryOptions) => {
    return checklists.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Frontend\NewsletterController::checklists
 * @see app/Http/Controllers/Frontend/NewsletterController.php:66
 * @route '/admin/checklists'
 */
checklists.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: checklists.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Frontend\NewsletterController::checklists
 * @see app/Http/Controllers/Frontend/NewsletterController.php:66
 * @route '/admin/checklists'
 */
checklists.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: checklists.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Frontend\NewsletterController::deleteMethod
 * @see app/Http/Controllers/Frontend/NewsletterController.php:79
 * @route '/admin/checklists/{uuid}'
 */
export const deleteMethod = (args: { uuid: string | number } | [uuid: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: deleteMethod.url(args, options),
    method: 'delete',
})

deleteMethod.definition = {
    methods: ["delete"],
    url: '/admin/checklists/{uuid}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Frontend\NewsletterController::deleteMethod
 * @see app/Http/Controllers/Frontend/NewsletterController.php:79
 * @route '/admin/checklists/{uuid}'
 */
deleteMethod.url = (args: { uuid: string | number } | [uuid: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { uuid: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    uuid: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        uuid: args.uuid,
                }

    return deleteMethod.definition.url
            .replace('{uuid}', parsedArgs.uuid.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Frontend\NewsletterController::deleteMethod
 * @see app/Http/Controllers/Frontend/NewsletterController.php:79
 * @route '/admin/checklists/{uuid}'
 */
deleteMethod.delete = (args: { uuid: string | number } | [uuid: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: deleteMethod.url(args, options),
    method: 'delete',
})
const NewsletterController = { subscribe, verify, index, checklists, deleteMethod, delete: deleteMethod }

export default NewsletterController
