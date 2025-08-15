<template>
<div>
  <div class="row justify-content-center">
    <div class="col-md-6 text-center">
      <h1 class="display-4 mt-3">Found your Church</h1>
      <h5 class="text-mutedmt-3">Here you can register your church on the RealFire network.</h5>
      <p class="text-muted mt-3">Start your 30 day free trial now.</p>
      <div>
      </div>
    </div>
  </div>
  <b-button variant="success" @click="showModal" class="">Found a Church</b-button>
  <div class="row justify-content-center mt-3">
    <div class="col-md-5">
      <b-jumbotron lead="Components">
          <p>For more information visit website</p>
      </b-jumbotron>
    </div>
    <div class="col-md-5">
      <b-jumbotron lead="Bootstrap 4">
          <p>For more information visit website</p>
      </b-jumbotron>
    </div>
  </div>
  <hr>
  <!-- Subscribe Modal -->
  <b-modal id="subscribe-modal" ref="subscribe-modal" hide-footer>
    <img class="lock-img" src="lock.png" alt="Powered with Stripe">
      <div class="d-block text-center">
        <!-- stripe connected account info -->
        <div v-show="showDetails">
          <div class="row">
            <div class="col">
              <div v-show="showBusinessForm" class="text-left">
                <div class="form-group">
                  <input type="email" class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" placeholder="Enter email">
                </div>
              </div>
              <!-- individual form begin -->
              <div v-show="!showBusinessForm" class="text-left">
                <!-- individual screen one -->
                <div v-show="indInfo" class="text-center">
                  <h5>To get paid we need more information.</h5>
                  <p>Are you registring as a Business or Individual?</p>
                  <div class="form-check form-check-inline">
                    <input  class="form-check-input" type="radio" name="inlineRadioOptions" id="inlineRadio1" value="option1">
                    <label class="form-check-label" for="inlineRadio1">Business</label>
                  </div>
                  <div class="form-check form-check-inline">
                    <input class="form-check-input" type="radio" name="inlineRadioOptions" id="inlineRadio2" value="option2" checked>
                    <label class="form-check-label" for="inlineRadio2">Individual</label>
                  </div>
                  <hr>
                  <div class="form-group">
                  <input autofocus id="first_name" type="text"  class="form-control" v-model="individual.first_name" placeholder="First Name">
                  </div>
                  <div class="form-group">
                  <input type="text" class="form-control" v-model="individual.last_name" placeholder="Last Name">
                  </div>
                  <div class="form-group">
                  <input type="text" class="form-control" v-model="individual.phone" placeholder="Phone Number">
                  </div>
                  <div class="form-group">
                    <datepicker v-model="dobDatepicker" :inline="false" input-class="form-control" placeholder="Enter your Date of Birth"></datepicker>
                  </div>
                  <hr>
                  <b-button class="mt-2" variant="primary" block @click="showindInfoTwo">Next</b-button>
                </div>
                <!-- individual screen two -->
                <div v-show="indInfoTwo" class="text-center">
                  <h5>What is your address?</h5>
                  <hr>
                  <div class="form-group">
                  <input id="address" type="text" class="form-control" v-model="individual.address.line1" placeholder="Address Line 1">
                  </div>
                  <div class="form-group">
                  <input type="text" class="form-control" v-model="individual.address.line2" placeholder="Address Line 2">
                  </div>
                  <div class="row form-group justify-content-around">
                  <input type="text" class="col-4 form-control" v-model="individual.address.city" placeholder="City">
                  <input type="text" class="col-3 form-control" v-model="individual.address.state" placeholder="State">
                  <input type="text" class="col-3 form-control" v-model="individual.address.postal_code" placeholder="Postal Code">
                  </div>
                  <hr>
                  <b-button class="mt-2" variant="primary" block @click="showSecureInfo">Next</b-button>
                </div>
                <!-- add personal information -->
                <div v-show="indSecureInfo" class="text-center">
                  <h5>Now let's set up how you get paid.</h5>
                  <hr>
                  <p class="text-muted"> Enter your Social Security Number</p>
                  <div class="form-group">
                  <input id="ssNumber" type="password" class="form-control" v-model="individual.id_number" placeholder="SS Number">
                  </div>
                  <p class="text-muted">Enter your Bank Information</p>
                  <div class="form-group">
                  <input type="text" class="form-control" v-model="bankAccount.routing_number" placeholder="Routing Number">
                  </div>
                  <div class="form-group">
                    <div id="bank-element"></div>
                  <input type="text" class="form-control" v-model="bankAccount.account_number" placeholder="Account Number">
                  </div>
                  <div class="form-group">
                  <input type="text" class="form-control" placeholder="Re-Enter Account Number">
                  </div>
                  <hr>
                  <b-button class="mt-2" variant="primary" block @click="showIdDocs">Next</b-button>
                </div>
                <!-- identity documentation -->
                <div v-show="idDocs" class="text-center justify-content-center">
                  <h5>The man makes us Verify your Identity..</h5>
                  <p class="text-muted">Please upload an image of the front and back of your ID</p>
                  <hr>
                  <div class="form-group">
                    <label>ID Front</label>
                    <br>
                    <croppa 
                                v-model="idFrontImage"
                                :width="400"
                                :height="200"
                    ></croppa>
                  </div>
                  <div class="form-group">
                    <label>ID Back</label>
                    <br>
                    <croppa 
                                v-model="idBackImage"
                                :width="400"
                                :height="200"
                    ></croppa>
                  </div>
                  <hr>
                  <b-button class="mt-2" variant="primary" block @click="showEnterCC">Upload ID</b-button>
                </div>
                <!-- add credit card to subscribe -->
                <div v-show="showCC" class="text-center">
                  <h5>Let's get your FREE 30 day trial started.</h5>
                  <hr>
                  <p class="text-muted"> Enter your Credit / Debit Card</p>
                  <div class="col-12 text-center">
                    <div class="form-group">
                      <div class="subscribe_container">
                      <div id="card-element"></div>
                      <div id="card-errors" role="alert"></div>
                    </div>
                    </div>
                    <p class="text-muted">You will be billed in 30 days from today $9.99 per month untill you cancel.</p>
                    <b-button class="mt-2" variant="primary" block @click="addIndividualCustomer">Complete Signup</b-button>
                    <p><small>By registering your account, you agree to our <a href="#" target="_blank">Services Agreement</a> and the <a href="https://stripe.com/connect-account/legal" target="_blank">Stripe Connected Account Agreement</a></small></p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <b-button class="mt-2" variant="link" block @click="startOver">Start Over</b-button>
      <img class="stripe-logo" src="powered_by_stripe@3x.png" alt="">
  </b-modal>
</div>
</template>

<script>
import { mapActions, mapGetters } from 'vuex'
import Datepicker from 'vuejs-datepicker';
import FF from '../api/ff'
import { setTimeout } from 'timers';
export default {
  name: 'churchRegister',
  computed: {
    ...mapGetters([
      'currentUser',
    ])
  },
  data() {
    return {
      api: null,
      stripe: null,
      dobDatepicker: null,
      showCC: false,
      showDetails: true,
      showBusinessForm: false,
      indInfo: false,
      indInfoTwo: false,
      idDocs: false,
      indSecureInfo: false,
      idFrontImage: {},
      idBackImage: {},
      vDocs: {},
      bankAccount: {
        country: 'US',
        currency: 'usd',
        routing_number: '110000000',
        account_number: '000123456789',
        account_holder_name: 'John Smith',
        account_holder_type: 'individual',
      },
      bankAccountToken: null,
      individual: {
        first_name: 'john',
        last_name: 'smith',
        dob: {
          day: 2,
          month: 4,
          year: 1993
        },
        address: {
          city: 'monroe',
          country: 'US',
          line1: '223 hello st',
          line2: '',
          postal_code: '30045',
          state: 'GA'
        },
        id_number: null,
        phone: "7703459393",
        verification: {
          document: {
            front: null,
            back: null
          }
        }
      },
      company: null,
      elements: null,
      card: null,
      style: {
        base: {
        color: '#32325d',
        fontFamily: '"Helvetica Neue", Helvetica, sans-serif',
        fontSmoothing: 'antialiased',
        fontSize: '20px',
        '::placeholder': {
          color: '#aab7c4'
          }     
        },
        invalid: {
          color: '#fa755a',
          iconColor: '#fa755a'
        }
        }
    }
  },
  watch: {
    showCC () {
      setTimeout(() => {
        window.document.getElementById('card-element').focus()
      }, 200)
    },
    indSecureInfo () {
      setTimeout(() => {
        window.document.getElementById('ssNumber').focus()
      }, 200)
    },
    indInfo () {
      setTimeout(() => {
        window.document.getElementById('first_name').focus()
      }, 200)
    },
    indInfoTwo () {
      setTimeout(() => {
        window.document.getElementById('address').focus()
      }, 200)
    }
  },
  components: {
    Datepicker
  },
  methods: {
    ...mapActions([
      'setAccount'
    ]),
    async uploadCroppedImage(croppa, isSensitive) {
        try {
            const image = await croppa.generateDataUrl('image/jpeg', .3)
            let res = await this.api.uploadImage({image, isSensitive})
            return res.data
        } catch (e) {
            this.$toasted.global.my_app_error({
                message : e.message
            });
        }
    },
    addIndividualCustomer () {
      let vm = this
      let ssToken = null
      let bankToken = null
      let cardToken = null
      this.stripe.createToken('pii', {
        personal_id_number: this.individual.id_number
      })
      .then(function(result) {
        if(result.error) console.log(result)
        ssToken = result.token
        vm.stripe.createToken('bank_account',vm.bankAccount)
        .then(function(result){
          if(result.error) console.log(result.error)
          bankToken = result.token
          vm.stripe.createToken(vm.card)
          .then(async function(result) {
            if(result.error) console.log(result)
              cardToken = result.token
              let individual = vm.individual
              vm.vDocs.idFront = await vm.uploadCroppedImage(vm.idFrontImage, true)
              vm.vDocs.idBack = await vm.uploadCroppedImage(vm.idBackImage, true)
              individual.dob.day = vm.dobDatepicker.getDate()
              individual.dob.month = vm.dobDatepicker.getMonth()
              individual.dob.year = vm.dobDatepicker.getFullYear()
              vm.api.addCustomer({ssToken, bankToken, cardToken, individual, vDocs: vm.vDocs})
              .then(async (res) => {
                let account = await vm.api.getAccount()
                vm.setAccount(account)
              })
              .catch((e) => console.log(e))
          });
        });
      });
    },
    showEnterCC () {
      this.idDocs = false
      this.showCC = true
    },
    showIdDocs () {
      this.indSecureInfo = false
      this.idDocs = true
    },
    showindInfoTwo() {
      this.indInfo = false
      this.indInfoTwo = true
    },
    showSecureInfo () {
      this.indSecureInfo = true
      this.indInfoTwo = false
    },
    setSubStage(value) {
      switch (true) {
        case value == 1:
        this.isSubbing = true
        console.log(value)
        case value == 2:
        this.isSubbing = false
        console.log(value)
      }
    },
    startOver() {
      this.dobDatepicker= null
      this.showCC= false
      this.showDetails= true
      this.showBusinessForm= false
      this.indInfo= true
      this.indInfoTwo= false
      this.idDocs= false
      this.indSecureInfo= false
      this.idFrontImage= {}
      this.idBackImage= {}
      this.bankAccount= {
        country: 'US',
        currency: 'usd',
        routing_number: '110000000',
        account_number: '000123456789',
        account_holder_name: 'John Smith',
        account_holder_type: 'individual',
      }
      this.bankAccountToken= null

      this.individual= {
        first_name: 'john',
        last_name: 'smith',
        dob: {
          day: 2,
          month: 4,
          year: 1993
          },
        address: {
          city: 'monroe',
          country: 'US',
          line1: '223 hello st',
          line2: '',
          postal_code: '30045',
          state: 'GA'
          },
        id_number: null,
        phone: "7703459393",
        verification: {
          document: {
            front: null,
            back: null
          }
          }
      }
      this.company= null
      this.elements= null
      this.card= null
      window.document.getElementById('first_name').focus()
    },
    showModal() {
      this.$refs['subscribe-modal'].show()
      this.showDetails = true
      },
    hideModal() {
      window.document.getElementById('first_name').focus()
      this.$refs['subscribe-modal'].hide()
    },
  },
  mounted () {
    this.elements = this.stripe.elements();
    this.card = this.elements.create('card', {style: this.style});
    this.card.mount('#card-element')
    this.card.addEventListener('change', function(event) {
    var displayError = document.getElementById('card-errors');
    if (event.error) {
      displayError.textContent = event.error.message;
    } else {
      displayError.textContent = '';
      }
    });
    this.indInfo = true;
  },
  async beforeMount() {
    this.stripe = Stripe('pk_test_NIQgReH128Z4uyw0dmI9LEOd');
    let token = await this.currentUser.getIdToken()
    this.api = new FF(token)
    let account = await this.api.getAccount()
    this.setAccount(account.data.account)
  }
}
</script>

<style scoped>
.btn-primary {
  background-color: #266db4 !important;
  outline: none;
  border: none;
}
.btn-primary:hover {
  background-color: #3679bc !important;
  outline: none;
  border: none;
}
.subscribe_container {
}
.StripeElement {
  box-sizing: border-box;

  height: 40px;

  padding: 10px 12px;

  border: 1px solid transparent;
  border-radius: 4px;
  background-color: white;

  box-shadow: 0 4px 7px 0 rgba(0,0,0,.2);
  -webkit-transition: box-shadow 150ms ease;
  transition: box-shadow 150ms ease;
}

.StripeElement--focus {
  box-shadow: 0 1px 3px 0 #cfd7df;
}

.StripeElement--invalid {
  border-color: #fa755a;
}

.StripeElement--webkit-autofill {
  background-color: #fefde5 !important;
}
.stripe-logo {
  margin-top: 15px;
  max-width:150px;
}
.lock-img {
  position: absolute;
  margin-top:-64px;
  left: 9px;
  width:40px;
}
</style>