import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Backend\CountryController::index
 * @see app/Http/Controllers/Backend/CountryController.php:26
 * @route '/admin/country'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/admin/country',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Backend\CountryController::index
 * @see app/Http/Controllers/Backend/CountryController.php:26
 * @route '/admin/country'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Backend\CountryController::index
 * @see app/Http/Controllers/Backend/CountryController.php:26
 * @route '/admin/country'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Backend\CountryController::index
 * @see app/Http/Controllers/Backend/CountryController.php:26
 * @route '/admin/country'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Backend\CountryController::store
 * @see app/Http/Controllers/Backend/CountryController.php:139
 * @route '/admin/country'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/admin/country',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Backend\CountryController::store
 * @see app/Http/Controllers/Backend/CountryController.php:139
 * @route '/admin/country'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Backend\CountryController::store
 * @see app/Http/Controllers/Backend/CountryController.php:139
 * @route '/admin/country'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Backend\CountryController::edit
 * @see app/Http/Controllers/Backend/CountryController.php:189
 * @route '/admin/country/{id}'
 */
export const edit = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/admin/country/{id}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Backend\CountryController::edit
 * @see app/Http/Controllers/Backend/CountryController.php:189
 * @route '/admin/country/{id}'
 */
edit.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return edit.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Backend\CountryController::edit
 * @see app/Http/Controllers/Backend/CountryController.php:189
 * @route '/admin/country/{id}'
 */
edit.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Backend\CountryController::edit
 * @see app/Http/Controllers/Backend/CountryController.php:189
 * @route '/admin/country/{id}'
 */
edit.head = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Backend\CountryController::basicUpdate
 * @see app/Http/Controllers/Backend/CountryController.php:214
 * @route '/admin/country/{id}/basic'
 */
export const basicUpdate = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: basicUpdate.url(args, options),
    method: 'post',
})

basicUpdate.definition = {
    methods: ["post"],
    url: '/admin/country/{id}/basic',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Backend\CountryController::basicUpdate
 * @see app/Http/Controllers/Backend/CountryController.php:214
 * @route '/admin/country/{id}/basic'
 */
basicUpdate.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return basicUpdate.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Backend\CountryController::basicUpdate
 * @see app/Http/Controllers/Backend/CountryController.php:214
 * @route '/admin/country/{id}/basic'
 */
basicUpdate.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: basicUpdate.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Backend\CountryController::heroUpdate
 * @see app/Http/Controllers/Backend/CountryController.php:266
 * @route '/admin/country/{id}/hero'
 */
export const heroUpdate = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: heroUpdate.url(args, options),
    method: 'post',
})

heroUpdate.definition = {
    methods: ["post"],
    url: '/admin/country/{id}/hero',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Backend\CountryController::heroUpdate
 * @see app/Http/Controllers/Backend/CountryController.php:266
 * @route '/admin/country/{id}/hero'
 */
heroUpdate.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return heroUpdate.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Backend\CountryController::heroUpdate
 * @see app/Http/Controllers/Backend/CountryController.php:266
 * @route '/admin/country/{id}/hero'
 */
heroUpdate.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: heroUpdate.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Backend\CountryController::howItWorks
 * @see app/Http/Controllers/Backend/CountryController.php:329
 * @route '/admin/country/{id}/edit-how-it-work'
 */
export const howItWorks = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: howItWorks.url(args, options),
    method: 'post',
})

howItWorks.definition = {
    methods: ["post"],
    url: '/admin/country/{id}/edit-how-it-work',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Backend\CountryController::howItWorks
 * @see app/Http/Controllers/Backend/CountryController.php:329
 * @route '/admin/country/{id}/edit-how-it-work'
 */
howItWorks.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return howItWorks.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Backend\CountryController::howItWorks
 * @see app/Http/Controllers/Backend/CountryController.php:329
 * @route '/admin/country/{id}/edit-how-it-work'
 */
howItWorks.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: howItWorks.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Backend\CountryController::whyChooseUs
 * @see app/Http/Controllers/Backend/CountryController.php:355
 * @route '/admin/country/{id}/why-choose-use'
 */
export const whyChooseUs = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: whyChooseUs.url(args, options),
    method: 'post',
})

whyChooseUs.definition = {
    methods: ["post"],
    url: '/admin/country/{id}/why-choose-use',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Backend\CountryController::whyChooseUs
 * @see app/Http/Controllers/Backend/CountryController.php:355
 * @route '/admin/country/{id}/why-choose-use'
 */
whyChooseUs.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return whyChooseUs.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Backend\CountryController::whyChooseUs
 * @see app/Http/Controllers/Backend/CountryController.php:355
 * @route '/admin/country/{id}/why-choose-use'
 */
whyChooseUs.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: whyChooseUs.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Backend\CountryController::testimonial
 * @see app/Http/Controllers/Backend/CountryController.php:402
 * @route '/admin/country/{id}/testimonial'
 */
export const testimonial = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: testimonial.url(args, options),
    method: 'post',
})

testimonial.definition = {
    methods: ["post"],
    url: '/admin/country/{id}/testimonial',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Backend\CountryController::testimonial
 * @see app/Http/Controllers/Backend/CountryController.php:402
 * @route '/admin/country/{id}/testimonial'
 */
testimonial.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return testimonial.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Backend\CountryController::testimonial
 * @see app/Http/Controllers/Backend/CountryController.php:402
 * @route '/admin/country/{id}/testimonial'
 */
testimonial.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: testimonial.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Backend\CountryController::visaTypes
 * @see app/Http/Controllers/Backend/CountryController.php:62
 * @route '/admin/country/{id}/visatypes'
 */
export const visaTypes = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: visaTypes.url(args, options),
    method: 'post',
})

visaTypes.definition = {
    methods: ["post"],
    url: '/admin/country/{id}/visatypes',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Backend\CountryController::visaTypes
 * @see app/Http/Controllers/Backend/CountryController.php:62
 * @route '/admin/country/{id}/visatypes'
 */
visaTypes.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return visaTypes.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Backend\CountryController::visaTypes
 * @see app/Http/Controllers/Backend/CountryController.php:62
 * @route '/admin/country/{id}/visatypes'
 */
visaTypes.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: visaTypes.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Backend\CountryController::clone
 * @see app/Http/Controllers/Backend/CountryController.php:469
 * @route '/admin/country/clone'
 */
export const clone = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: clone.url(options),
    method: 'post',
})

clone.definition = {
    methods: ["post"],
    url: '/admin/country/clone',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Backend\CountryController::clone
 * @see app/Http/Controllers/Backend/CountryController.php:469
 * @route '/admin/country/clone'
 */
clone.url = (options?: RouteQueryOptions) => {
    return clone.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Backend\CountryController::clone
 * @see app/Http/Controllers/Backend/CountryController.php:469
 * @route '/admin/country/clone'
 */
clone.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: clone.url(options),
    method: 'post',
})
const CountryController = { index, store, edit, basicUpdate, heroUpdate, howItWorks, whyChooseUs, testimonial, visaTypes, clone }

export default CountryController
