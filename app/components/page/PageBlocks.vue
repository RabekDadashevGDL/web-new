<script setup>
import { computed } from "vue"

import BreadCrumbs from "~/components/shared/BreadCrumbs.vue"
import SharedTitle from "~/components/shared/Title.vue"
import SharedSoloImage from "~/components/shared/SoloImage.vue"
import SharedSoloText from "~/components/shared/SoloText.vue"
import SharedSlider from "~/components/shared/Slider.vue"
import ImageAndBorderText from "../shared/ImageAndBorderText.vue"
import BorderTextAndWorkHours from "../shared/BorderTextAndWorkHours.vue"
import ContactInfoAndMap from "../shared/ContactInfoAndMap.vue"
import TextAndImage from "../shared/TextAndImage.vue"
import DonwloadFile from "../shared/DonwloadFile.vue"

import MainTitle from "../mainpage/MainTitle.vue"
import MainQuote from "../mainpage/MainQuote.vue"
import ImageAndText from "../mainpage/ImageAndText.vue"

import NewsDate from "../news/NewsDate.vue"
import AllNews from "../news/AllNews.vue"

import JobDescription from "../job/JobDescription.vue"
import JobConditionsList from "../job/JobConditionsList.vue"
import JobContacts from "../job/JobContacts.vue"
import JobList from "../job/JobList.vue"

import OrangeButton from "~/ui/Buttons/OrangeButton.vue"
import EmployeesBlock from "../shared/EmployeesBlock.vue"
import LinksContainer from "../shared/LinksContainer.vue"
import ContactUs from "../shared/ContactUs.vue"
import ContactFormBlock from "../shared/ContactFormBlock.vue"
import SponsorsBlock from "../sponsors/SponsorsBlock.vue"
import DonateMethods from "../shared/DonateMethods.vue"
import TitleWithLink from "../mainpage/TitleWithLink.vue"
import MainSlider from "../mainpage/MainSlider.vue"
import ErrorContent from "../error/ErrorContent.vue"

const props = defineProps({
  blocks: { type: Array, default: () => [] }
})

const map = {
  "shared.bread-crumbs": BreadCrumbs,
  "shared.title": SharedTitle,
  "shared.solo-image": SharedSoloImage,
  "shared.solo-text": SharedSoloText,
  "shared.slider": SharedSlider,
  "shared.image-and-border-text": ImageAndBorderText,
  "shared.border-text-and-work-hours": BorderTextAndWorkHours,
  "shared.contact-info-and-map": ContactInfoAndMap,
  "shared.text-and-image": TextAndImage,
  "shared.download-file": DonwloadFile,
  "shared.employees-block": EmployeesBlock,
  "shared.links-container": LinksContainer,
  "shared.contact-us": ContactUs,
  "shared.contact-form": ContactFormBlock,
  "shared.donate-methods": DonateMethods,
  "shared.orange-button": OrangeButton,

  "main-page.main-title": MainTitle,
  "main-page.main-quote": MainQuote,
  "main-page.text-and-image": ImageAndText,
  "main-page.title-with-link": TitleWithLink,
  "main-page.main-slider": MainSlider,

  "news-page.all-news": AllNews,
  "news-page.news-date": NewsDate,

  "job.job-description": JobDescription,
  "job.job-conditions-list": JobConditionsList,
  "job.job-contacts": JobContacts,
  "job.job-list": JobList,

  "sponsors-page.sponsors-block": SponsorsBlock,

  "error-page.error-content": ErrorContent,
}

const resolve = (type) => map[type] || null

const filteredBlocks = computed(() => props.blocks ?? [])
</script>

<template>
  <div v-if="filteredBlocks.length">
    <component
      v-for="(b, i) in filteredBlocks"
      :key="b.id || `${b.__component}-${i}`"
      :is="resolve(b.__component)"
      :block="b"
    />
  </div>
  <div v-else class="load--page"><div class="loader"></div></div>
</template>