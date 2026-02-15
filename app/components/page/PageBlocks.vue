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

import NewsDate from "../news/NewsDate.vue"
import AllNews from "../news/AllNews.vue"

import JobDescription from "../job/JobDescription.vue"
import JobConditionsList from "../job/JobConditionsList.vue"
import JobContacts from "../job/JobContacts.vue"
import JobList from "../job/JobList.vue"

import OrangeButton from "~/ui/Buttons/OrangeButton.vue"
import EmployeesBlock from "../shared/EmployeesBlock.vue"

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

  "main-page.main-title": MainTitle,
  "main-page.main-quote": MainQuote,

  "news-page.all-news": AllNews,
  "news-page.news-date": NewsDate,

  "job.job-description": JobDescription,
  "job.job-conditions-list": JobConditionsList,
  "job.job-contacts": JobContacts,
  "job.job-list": JobList,

  "shared.orange-button": OrangeButton
}

const resolve = (type) => map[type] || null

const filteredBlocks = computed(() => {
  let employeesUsed = false

  return (props.blocks ?? []).filter((b) => {
    if (b?.__component !== "shared.employees-block") return true
    if (employeesUsed) return false
    employeesUsed = true
    return true
  })
})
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
</template>
