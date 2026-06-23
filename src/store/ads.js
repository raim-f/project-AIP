export default {
  state: {
    ads: [
      {
        title: "Товар 1",
        desc: "Описание товара 1",
        promo: true,
        src: "https://cdn.vuetifyjs.com/images/carousel/squirrel.jpg",
        id: "1"
      },
      {
        title: "Товар 2",
        desc: "Описание товара 2",
        promo: true,
        src: "https://cdn.vuetifyjs.com/images/carousel/sky.jpg",
        id: "2"
      },
      {
        title: "Товар 3",
        desc: "Описание товара 3",
        promo: true,
        src: "https://cdn.vuetifyjs.com/images/carousel/bird.jpg",
        id: "3"
      }
    ]
  },
  mutations: {
    createAd(state, payload) {
      state.ads.push(payload)
    }
  },
  actions: {
    createAd({ commit }, payload) {
      payload.id = Math.random()
      commit('createAd', payload)
    }
  },
  getters: {
    ads(state) {
      return state.ads
    },
    promoAds(state) {
      return state.ads.filter(ad => ad.promo)
    },
    myAds(state) {
      return state.ads
    },
    adById(state) {
      return id => {
        return state.ads.find(ad => ad.id == id)
      }
    }
  }
}