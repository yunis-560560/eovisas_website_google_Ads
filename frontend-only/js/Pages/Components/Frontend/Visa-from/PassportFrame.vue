<template>

    <!-- Top Overlay -->

    <div
        class="overlay"
        :style="topStyle"
    ></div>

    <!-- Left Overlay -->

    <div
        class="overlay"
        :style="leftStyle"
    ></div>

    <!-- Right Overlay -->

    <div
        class="overlay"
        :style="rightStyle"
    ></div>

    <!-- Bottom Overlay -->

    <div
        class="overlay"
        :style="bottomStyle"
    ></div>

    <!-- Passport Guide -->

    <div
        class="passport-frame"
        :class="{ valid }"
        :style="frameStyle"
    >

        <div class="corner tl"></div>
        <div class="corner tr"></div>
        <div class="corner bl"></div>
        <div class="corner br"></div>

        <PassportTarget />

    </div>

    <!-- Bottom Instruction -->

    <div class="instruction">

        Fit the document into the frame

    </div>

</template>

<script setup lang="ts">
import { computed } from "vue";
import PassportTarget from "./PassportTarget.vue";
import type { PassportGuide } from "./utils/passportGuide";

const props = defineProps<{
    guide: PassportGuide;
    valid: boolean;
}>();

const frameStyle = computed(() => ({
    left: `${props.guide.x}px`,
    top: `${props.guide.y}px`,
    width: `${props.guide.width}px`,
    height: `${props.guide.height}px`
}));

const topStyle = computed(() => ({
    left: "0",
    top: "0",
    width: "100%",
    height: `${props.guide.y}px`
}));

const bottomStyle = computed(() => ({
    left: "0",
    top: `${props.guide.y + props.guide.height}px`,
    width: "100%",
    height: `calc(100% - ${props.guide.y + props.guide.height}px)`
}));

const leftStyle = computed(() => ({
    left: "0",
    top: `${props.guide.y}px`,
    width: `${props.guide.x}px`,
    height: `${props.guide.height}px`
}));

const rightStyle = computed(() => ({
    left: `${props.guide.x + props.guide.width}px`,
    top: `${props.guide.y}px`,
    width: `calc(100% - ${props.guide.x + props.guide.width}px)`,
    height: `${props.guide.height}px`
}));

</script>

<style scoped>

/* ==========================================================
   Dark Overlay
========================================================== */

.overlay{

    position:fixed;

    background:rgba(0,0,0,.58);

    pointer-events:none;

    z-index:10;

}

/* ==========================================================
   Passport Frame
========================================================== */

.passport-frame{

    position:fixed;

    top:50% !important;

    bottom:50% !important;

    left:50% !important;

    box-sizing:border-box;

    border:3px solid rgba(255,255,255,.95);

    border-radius:22px;

    pointer-events:none;

    z-index:20;

    overflow:hidden;

    transition:
        border-color .25s ease,
        box-shadow .25s ease;

}

/* ==========================================================
   Validation
========================================================== */

.passport-frame.valid{

    border-color:#1ED760;

    box-shadow:

        0 0 0 2px rgba(30,215,96,.25),

        0 0 20px rgba(30,215,96,.45);

}

/* ==========================================================
   Corner Guides
========================================================== */

.corner{

    position:absolute;

    width:34px;

    height:34px;

    border-color:#ffffff;

    transition:border-color .25s ease;

}

.passport-frame.valid .corner{

    border-color:#1ED760;

}

/* Top Left */

.tl{

    top:-3px;

    left:-3px;

    border-top:5px solid;

    border-left:5px solid;

    border-top-left-radius:14px;

}

/* Top Right */

.tr{

    top:-3px;

    right:-3px;

    border-top:5px solid;

    border-right:5px solid;

    border-top-right-radius:14px;

}

/* Bottom Left */

.bl{

    left:-3px;

    bottom:-3px;

    border-left:5px solid;

    border-bottom:5px solid;

    border-bottom-left-radius:14px;

}

/* Bottom Right */

.br{

    right:-3px;

    bottom:-3px;

    border-right:5px solid;

    border-bottom:5px solid;

    border-bottom-right-radius:14px;

}

/* ==========================================================
   Passport Target
========================================================== */

:deep(.target){

    position:absolute;

    left:50%;

    top:50%;

    transform:translate(-50%,-50%);

}

/* ==========================================================
   Bottom Instruction
========================================================== */

.instruction{

    position:fixed;

    left:50%;

    bottom:48px;

    transform:translateX(-50%);

    background:rgba(0,0,0,.72);

    color:#fff;

    padding:12px 24px;

    border-radius:999px;

    font-size:15px;

    font-weight:500;

    text-align:center;

    white-space:nowrap;

    z-index:30;

    pointer-events:none;

    backdrop-filter:blur(8px);

}

/* ==========================================================
   Mobile
========================================================== */

@media (max-width:768px){

    .passport-frame{

        border-width:2px;

        border-radius:18px;

    }

    .corner{

        width:28px;

        height:28px;

    }

    .tl,
    .tr,
    .bl,
    .br{

        border-width:4px;

    }

    .instruction{

        width:88%;

        bottom:32px;

        padding:10px 16px;

        font-size:14px;

        white-space:normal;

    }

}

</style>
