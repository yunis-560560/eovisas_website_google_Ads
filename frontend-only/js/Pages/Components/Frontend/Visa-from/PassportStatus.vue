<template>

<div class="status">

{{message}}

</div>

</template>

<script setup lang="ts">

defineProps<{

message:string

}>()

</script>

<style scoped>

.status{

position:absolute;

top:40px;

left:50%;

transform:translateX(-50%);

background:rgba(0,0,0,.5);

padding:12px 22px;

border-radius:30px;

color:white;

z-index:200;

}

</style>
