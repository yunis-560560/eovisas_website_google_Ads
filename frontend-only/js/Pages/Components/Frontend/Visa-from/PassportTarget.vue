<template>

<div class="target">

<div class="circle"></div>

<div class="lineH"></div>

<div class="lineV"></div>

</div>

</template>

<style scoped>

.target{

position:absolute;

left:50%;

top:50%;

transform:translate(-50%,-50%);

}

.circle{

width:44px;

height:44px;

border-radius:50%;

border:2px solid white;

}

.lineH{

position:absolute;

width:84px;

height:2px;

background:white;

left:-20px;

top:21px;

}

.lineV{

position:absolute;

height:84px;

width:2px;

background:white;

left:21px;

top:-20px;

}

</style>
