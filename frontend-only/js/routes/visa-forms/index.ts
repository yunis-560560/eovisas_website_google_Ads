import { queryParams, type QueryParams } from './../../wayfinder'

export const visaForms = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: visaForms.url(options),
    method: 'get',
})

visaForms.definition = {
    methods: ['get', 'head'],
    url: '/admin/visa-forms',
}

visaForms.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return visaForms.definition.url + queryParams(options)
}

visaForms.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: visaForms.url(options),
    method: 'get',
})

visaForms.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: visaForms.url(options),
    method: 'head',
})

export default visaForms
