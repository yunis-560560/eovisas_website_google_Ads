import { queryParams, type QueryParams } from './../../wayfinder'

/**
 * @see \App\Http\Controllers\Frontend\CountryController::downloadChecklist
 * @see app/Http/Controllers/Frontend/CountryController.php:58
 * @route /countries/{uuid}/download-checklist
 */
export const downloadChecklist = (args: { uuid: string | number } | [uuid: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: downloadChecklist.url(args, options),
    method: 'post',
})

downloadChecklist.definition = {
    methods: ['post'],
    url: '\/countries\/{uuid}\/download-checklist',
}

/**
 * @see \App\Http\Controllers\Frontend\CountryController::downloadChecklist
 * @see app/Http/Controllers/Frontend/CountryController.php:58
 * @route /countries/{uuid}/download-checklist
 */
downloadChecklist.url = (args: { uuid: string | number } | [uuid: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { uuid: args }
    }

    if (Array.isArray(args)) {
        args = {
            uuid: args[0],
        }
    }

    const parsedArgs = {
        uuid: args.uuid,
    }

    return downloadChecklist.definition.url
            .replace('{uuid}', parsedArgs.uuid.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Frontend\CountryController::downloadChecklist
 * @see app/Http/Controllers/Frontend/CountryController.php:58
 * @route /countries/{uuid}/download-checklist
 */
downloadChecklist.post = (args: { uuid: string | number } | [uuid: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: downloadChecklist.url(args, options),
    method: 'post',
})

export default downloadChecklist
