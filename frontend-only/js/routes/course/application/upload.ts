import { queryParams, type QueryParams } from './../../../wayfinder'

/**
 * @see \App\Http\Controllers\Frontend\StudentApplicationProcess::upload
 * @see app/Http/Controllers/Frontend/StudentApplicationProcess.php:205
 * @route /course-application-upload/{token}
 */
export const upload = (args: { token: string | number } | [token: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: upload.url(args, options),
    method: 'post',
})

upload.definition = {
    methods: ['post'],
    url: '\/course-application-upload\/{token}',
}

/**
 * @see \App\Http\Controllers\Frontend\StudentApplicationProcess::upload
 * @see app/Http/Controllers/Frontend/StudentApplicationProcess.php:205
 * @route /course-application-upload/{token}
 */
upload.url = (args: { token: string | number } | [token: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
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

    return upload.definition.url
            .replace('{token}', parsedArgs.token.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Frontend\StudentApplicationProcess::upload
 * @see app/Http/Controllers/Frontend/StudentApplicationProcess.php:205
 * @route /course-application-upload/{token}
 */
upload.post = (args: { token: string | number } | [token: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: upload.url(args, options),
    method: 'post',
})

export default upload
