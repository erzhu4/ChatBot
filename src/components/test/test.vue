<template>
  <div class="container">
    <form @submit.prevent="submitForm" class="form">
      <label for="project-bff">Project/BFF:</label>
      <input id="project-bff" v-model="formData['Project/BFF']" type="text" name="Project/BFF">

      <div class="date-field-container">
        <label for="start-date">Start Date:</label>
        <input id="start-date" v-model="formData.StartDate" type="date" name="Start Date">
      </div>

      <div class="date-field-container">
        <label for="end-date">End Date:</label>
        <input id="end-date" v-model="formData.EndDate" type="date" name="End Date">
      </div>

      <label for="total-number-of-interviews">Total number of Interviews:</label>
      <input id="total-number-of-interviews" v-model.number="formData['Total number of Interviews']" min="0" max="99" type="number" name="Total number of Interviews">

      <label for="list-of-vendors">List of Vendors:</label>
      <select id="list-of-vendors" v-model="formData['List of Vendors']" name="List of Vendors">
        <option value="" selected disabled hidden>Select an option</option>
        <option value="option1">Option 1</option>
        <option value="option2">Option 2</option>
        <option value="option3">Option 3</option>
      </select>

      <label for="preferred-roles">Preferred roles:</label>
      <select id="preferred-roles" v-model="formData['Preferred roles']" name="Preferred roles">
        <option value="" selected disabled hidden>Select an option</option>
        <option value="option1">Option 1</option>
        <option value="option2">Option 2</option>
        <option value="option3">Option 3</option>
      </select>

      <label for="dnc-company">DNC Company:</label>
      <select id="dnc-company" v-model="formData['DNC Company']" name="DNC Company">
        <option value="" selected disabled hidden>Select an option</option>
        <option value="option1">Option 1</option>
        <option value="option2">Option 2</option>
        <option value="option3">Option 3</option>
      </select>

      <label for="screener-questions">Screener questions:</label>
      <select id="screener-questions" v-model="formData['Screener questions']" name="Screener questions">
        <option value="" selected disabled hidden>Select an option</option>
        <option value="option1">Option 1</option>
        <option value="option2">Option 2</option>
        <option value="option3">Option 3</option>
      </select>
    </form>
  </div>
</template>

<script>
export default {
  data() {
    return {
      formData: {
        'Project/BFF': '',
        StartDate: '',
        EndDate: '',
        'Total number of Interviews': null,
        'List of Vendors': '',
        'Preferred roles': '',
        'DNC Company': '',
        'Screener questions': ''
      }
    }
  },
  methods: {
    submitForm() {
      console.log(this.formData)
    }
  }
}
</script>

<style scoped>
.container {
  max-width: 600px;
  margin: auto;
}

.form {
  display: flex;
  flex-direction: column;
}

.date-field-container {
  display: flex;
}
</style>