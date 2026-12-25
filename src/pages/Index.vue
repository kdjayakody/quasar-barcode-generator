<template>
  <q-page class="q-pa-md q-pa-lg-xl">
    <div class="text-center q-mb-lg">
      <h1 class="text-h4 q-my-md">KDJ Barcode Generator</h1>
      <p class="text-body1 text-grey-8">
        Type an item code to render a barcode, then download it as a PNG.
      </p>
    </div>

    <div class="text-subtitle1 q-mb-sm">Barcode Settings</div>
    <div class="row q-col-gutter-md">
      <div class="col-12 col-sm-6 col-md-4">
        <q-input filled v-model="options.lineColor" label="Line colour" class="my-input">
          <template v-slot:append>
            <q-icon name="colorize" class="cursor-pointer">
              <q-popup-proxy transition-show="scale" transition-hide="scale">
                <q-color v-model="options.lineColor" />
              </q-popup-proxy>
            </q-icon>
          </template>
        </q-input>
      </div>
      <div class="col-12 col-sm-6 col-md-4">
        <q-input filled v-model="options.background" label="Background colour" class="my-input">
          <template v-slot:append>
            <q-icon name="colorize" class="cursor-pointer">
              <q-popup-proxy transition-show="scale" transition-hide="scale">
                <q-color v-model="options.background" />
              </q-popup-proxy>
            </q-icon>
          </template>
        </q-input>
      </div>
      <div class="col-6 col-sm-3 col-md-1">
        <q-input label="Font Size" v-model.number="options.fontSize" type="number" filled />
      </div>
      <div class="col-6 col-sm-3 col-md-1">
        <q-input label="Width" v-model.number="options.width" type="number" filled />
      </div>
      <div class="col-6 col-sm-3 col-md-1">
        <q-input label="Height" v-model.number="options.height" type="number" filled />
      </div>
      <div class="col-6 col-sm-3 col-md-1">
        <q-input label="Margin" v-model.number="options.margin" type="number" filled />
      </div>
    </div>

    <div class="barcode-container q-pt-lg text-center">
      <q-input
        rounded
        outlined
        v-model="barcodeValue"
        placeholder="Item Code"
        class="barcode-input"
      />
      <p class="q-mt-md q-mb-sm">Barcode Result</p>
      <barcode
        v-if="barcodeValue"
        :value="barcodeValue"
        :elementTag="tag"
        :background="options.background"
        :lineColor="options.lineColor"
        :fontSize="options.fontSize"
        :margin="options.margin"
        :width="options.width"
        :height="options.height"
      />
      <p v-else class="text-grey-7">Enter an item code to generate a barcode.</p>
      <div v-if="barcodeValue" class="q-mt-md">
        <q-btn color="primary" unelevated label="Download Now" @click="downloadBarcode" />
        <p class="q-pt-xs text-grey-7">If the button does not work, right-click the barcode and save the image.</p>
      </div>
    </div>
  </q-page>
</template>

<script>
import VueBarcode from 'vue-barcode'

export default {
  name: 'IndexPage',
  components: {
    barcode: VueBarcode
  },
  data () {
    return {
      barcodeValue: 'KDJ-123456',
      tag: 'canvas',
      options: {
        lineColor: '#ff7069',
        fontSize: 15,
        width: 2,
        height: 60,
        margin: 10,
        background: '#ffffff'
      }
    }
  },
  methods: {
    downloadBarcode () {
      const canvas = this.$el.querySelector('.vue-barcode-element')
      if (!canvas || typeof canvas.toDataURL !== 'function') {
        return
      }
      const link = document.createElement('a')
      const safeName = String(this.barcodeValue).replace(/[^\w.-]+/g, '_') || 'barcode'
      link.download = `${safeName}.png`
      link.href = canvas.toDataURL('image/png')
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    }
  }
}
</script>

<style scoped>
.barcode-input {
  max-width: 360px;
  margin: 0 auto;
}
</style>
