<template>
    <div>
        <div class="flex gap-4 mt-6 items-center">
            <span class="text-sm text-gray-600">Share:</span>
            <SFacebook :url="shareUrl" @click="recordShare" :share-options="shareOptions">
                <i class="pi pi-facebook text-xl"></i>
            </SFacebook>
            <STwitter :url="shareUrl" @click="recordShare" :share-options="shareOptions">
                <i class="pi pi-twitter text-xl"></i>
            </STwitter>
            <SWhatsApp :url="shareUrl" @click="recordShare" :share-options="shareOptions">
                <i class="pi pi-whatsapp text-xl"></i>
            </SWhatsApp>
            <STelegram :url="shareUrl" @click="recordShare" :share-options="shareOptions">
                <i class="pi pi-telegram text-xl"></i>
            </STelegram>
            <SLinkedIn :url="shareUrl" @click="recordShare" :share-options="shareOptions">
                <i class="pi pi-linkedin text-xl"></i>
            </SLinkedIn>
        </div>
        <p class="text-sm text-gray-500 mt-2">
            Total Shares: {{ blog.share_count || 0 }}
        </p>
    </div>
</template>

<script setup>
import { SFacebook, STwitter, SWhatsApp, STelegram, SLinkedIn } from 'vue-socials'
import { router } from '@inertiajs/vue3'
import share from '../../routes/blogs/share'

const props = defineProps({
    blog: Object
})

const shareUrl = `${window.location.origin}/blog/${props.blog.slug}`

const shareOptions = {
    title: props.blog.title,
    description: props.blog.excerpt || '',
    hashtags: 'travel,blog', 
}

const recordShare = () => {
    router.post(
        share.url(props.blog.uuid),
        {},
        {
            preserveScroll: true,
            onError: (errors) => {
                console.error('Failed to record share', errors)
            }
        }
    )
}
</script>
