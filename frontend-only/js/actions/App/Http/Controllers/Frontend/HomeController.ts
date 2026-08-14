import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults, validateParameters } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Frontend\HomeController::index
 * @see app/Http/Controllers/Frontend/HomeController.php:19
 * @route '/'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Frontend\HomeController::index
 * @see app/Http/Controllers/Frontend/HomeController.php:19
 * @route '/'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Frontend\HomeController::index
 * @see app/Http/Controllers/Frontend/HomeController.php:19
 * @route '/'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Frontend\HomeController::index
 * @see app/Http/Controllers/Frontend/HomeController.php:19
 * @route '/'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Frontend\HomeController::about
 * @see app/Http/Controllers/Frontend/HomeController.php:189
 * @route '/about'
 */
export const about = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: about.url(options),
    method: 'get',
})

about.definition = {
    methods: ["get","head"],
    url: '/about',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Frontend\HomeController::about
 * @see app/Http/Controllers/Frontend/HomeController.php:189
 * @route '/about'
 */
about.url = (options?: RouteQueryOptions) => {
    return about.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Frontend\HomeController::about
 * @see app/Http/Controllers/Frontend/HomeController.php:189
 * @route '/about'
 */
about.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: about.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Frontend\HomeController::about
 * @see app/Http/Controllers/Frontend/HomeController.php:189
 * @route '/about'
 */
about.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: about.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Frontend\HomeController::tutorials
 * @see app/Http/Controllers/Frontend/HomeController.php:224
 * @route '/tutorials'
 */
export const tutorials = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: tutorials.url(options),
    method: 'get',
})

tutorials.definition = {
    methods: ["get","head"],
    url: '/tutorials',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Frontend\HomeController::tutorials
 * @see app/Http/Controllers/Frontend/HomeController.php:224
 * @route '/tutorials'
 */
tutorials.url = (options?: RouteQueryOptions) => {
    return tutorials.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Frontend\HomeController::tutorials
 * @see app/Http/Controllers/Frontend/HomeController.php:224
 * @route '/tutorials'
 */
tutorials.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: tutorials.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Frontend\HomeController::tutorials
 * @see app/Http/Controllers/Frontend/HomeController.php:224
 * @route '/tutorials'
 */
tutorials.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: tutorials.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Frontend\HomeController::trackApplication
 * @see app/Http/Controllers/Frontend/HomeController.php:44
 * @route '/track/{token?}'
 */
export const trackApplication = (args?: { token?: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: trackApplication.url(args, options),
    method: 'get',
})

trackApplication.definition = {
    methods: ["get","head"],
    url: '/track/{token?}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Frontend\HomeController::trackApplication
 * @see app/Http/Controllers/Frontend/HomeController.php:44
 * @route '/track/{token?}'
 */
trackApplication.url = (args?: { token?: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { token: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    token: args[0],
                }
    }

    args = applyUrlDefaults(args)

    validateParameters(args, [
            "token",
        ])

    const parsedArgs = {
                        token: args?.token,
                }

    return trackApplication.definition.url
            .replace('{token?}', parsedArgs.token?.toString() ?? '')
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Frontend\HomeController::trackApplication
 * @see app/Http/Controllers/Frontend/HomeController.php:44
 * @route '/track/{token?}'
 */
trackApplication.get = (args?: { token?: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: trackApplication.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Frontend\HomeController::trackApplication
 * @see app/Http/Controllers/Frontend/HomeController.php:44
 * @route '/track/{token?}'
 */
trackApplication.head = (args?: { token?: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: trackApplication.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Frontend\HomeController::verifyDownloadToken
 * @see app/Http/Controllers/Frontend/HomeController.php:104
 * @route '/verify-download-token'
 */
export const verifyDownloadToken = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: verifyDownloadToken.url(options),
    method: 'post',
})

verifyDownloadToken.definition = {
    methods: ["post"],
    url: '/verify-download-token',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Frontend\HomeController::verifyDownloadToken
 * @see app/Http/Controllers/Frontend/HomeController.php:104
 * @route '/verify-download-token'
 */
verifyDownloadToken.url = (options?: RouteQueryOptions) => {
    return verifyDownloadToken.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Frontend\HomeController::verifyDownloadToken
 * @see app/Http/Controllers/Frontend/HomeController.php:104
 * @route '/verify-download-token'
 */
verifyDownloadToken.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: verifyDownloadToken.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Frontend\HomeController::downloadDocument
 * @see app/Http/Controllers/Frontend/HomeController.php:161
 * @route '/download-document/{id}'
 */
export const downloadDocument = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: downloadDocument.url(args, options),
    method: 'get',
})

downloadDocument.definition = {
    methods: ["get","head"],
    url: '/download-document/{id}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Frontend\HomeController::downloadDocument
 * @see app/Http/Controllers/Frontend/HomeController.php:161
 * @route '/download-document/{id}'
 */
downloadDocument.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return downloadDocument.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Frontend\HomeController::downloadDocument
 * @see app/Http/Controllers/Frontend/HomeController.php:161
 * @route '/download-document/{id}'
 */
downloadDocument.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: downloadDocument.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Frontend\HomeController::downloadDocument
 * @see app/Http/Controllers/Frontend/HomeController.php:161
 * @route '/download-document/{id}'
 */
downloadDocument.head = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: downloadDocument.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Frontend\HomeController::myApplications
 * @see app/Http/Controllers/Frontend/HomeController.php:232
 * @route '/my-applications'
 */
export const myApplications = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: myApplications.url(options),
    method: 'get',
})

myApplications.definition = {
    methods: ["get","head"],
    url: '/my-applications',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Frontend\HomeController::myApplications
 * @see app/Http/Controllers/Frontend/HomeController.php:232
 * @route '/my-applications'
 */
myApplications.url = (options?: RouteQueryOptions) => {
    return myApplications.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Frontend\HomeController::myApplications
 * @see app/Http/Controllers/Frontend/HomeController.php:232
 * @route '/my-applications'
 */
myApplications.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: myApplications.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Frontend\HomeController::myApplications
 * @see app/Http/Controllers/Frontend/HomeController.php:232
 * @route '/my-applications'
 */
myApplications.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: myApplications.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Frontend\HomeController::show
 * @see app/Http/Controllers/Frontend/HomeController.php:279
 * @route '/my-applications/{token}'
 */
export const show = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/my-applications/{token}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Frontend\HomeController::show
 * @see app/Http/Controllers/Frontend/HomeController.php:279
 * @route '/my-applications/{token}'
 */
show.url = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return show.definition.url
            .replace('{token}', parsedArgs.token.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Frontend\HomeController::show
 * @see app/Http/Controllers/Frontend/HomeController.php:279
 * @route '/my-applications/{token}'
 */
show.get = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Frontend\HomeController::show
 * @see app/Http/Controllers/Frontend/HomeController.php:279
 * @route '/my-applications/{token}'
 */
show.head = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Frontend\HomeController::edit
 * @see app/Http/Controllers/Frontend/HomeController.php:305
 * @route '/application/edit/{token}'
 */
export const edit = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/application/edit/{token}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Frontend\HomeController::edit
 * @see app/Http/Controllers/Frontend/HomeController.php:305
 * @route '/application/edit/{token}'
 */
edit.url = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return edit.definition.url
            .replace('{token}', parsedArgs.token.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Frontend\HomeController::edit
 * @see app/Http/Controllers/Frontend/HomeController.php:305
 * @route '/application/edit/{token}'
 */
edit.get = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Frontend\HomeController::edit
 * @see app/Http/Controllers/Frontend/HomeController.php:305
 * @route '/application/edit/{token}'
 */
edit.head = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Frontend\HomeController::update
 * @see app/Http/Controllers/Frontend/HomeController.php:315
 * @route '/application/update/{token}'
 */
export const update = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put"],
    url: '/application/update/{token}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Frontend\HomeController::update
 * @see app/Http/Controllers/Frontend/HomeController.php:315
 * @route '/application/update/{token}'
 */
update.url = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return update.definition.url
            .replace('{token}', parsedArgs.token.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Frontend\HomeController::update
 * @see app/Http/Controllers/Frontend/HomeController.php:315
 * @route '/application/update/{token}'
 */
update.put = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

/**
* @see \App\Http\Controllers\Frontend\HomeController::destroy
 * @see app/Http/Controllers/Frontend/HomeController.php:328
 * @route '/application/delete/{token}'
 */
export const destroy = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/application/delete/{token}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Frontend\HomeController::destroy
 * @see app/Http/Controllers/Frontend/HomeController.php:328
 * @route '/application/delete/{token}'
 */
destroy.url = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return destroy.definition.url
            .replace('{token}', parsedArgs.token.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Frontend\HomeController::destroy
 * @see app/Http/Controllers/Frontend/HomeController.php:328
 * @route '/application/delete/{token}'
 */
destroy.delete = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})
const HomeController = { index, about, tutorials, trackApplication, verifyDownloadToken, downloadDocument, myApplications, show, edit, update, destroy }

export default HomeController
