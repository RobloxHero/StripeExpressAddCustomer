import axios from 'axios';
import Vue from 'vue';

export default class firebasefunctions {
    constructor(token) {
        this.token = token || '';
        this.url = 'http://localhost:5000/realfire/us-central1/api/';
        this.ax = axios.create({
            baseURL: this.url,
            timeout: 30000,
            headers: {'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json'}
          });
    }
    // type is a string. It is not required. Without a type it uses the default axios all functionality,
    // except,...  this function returns an object with the api name as the key.
    // Options are:
    // - 'peepDetails', 'spots'
    async all(promiseArr, type) {
        try {
            return await axios.all(promiseArr)
            .then((data) => {
                if (type && type === 'peepDetails') {
                    return data.map(({config, data}) => {
                        return {
                            uid: JSON.parse(config.data).uid,
                            email: data
                        };
                    });
                } else if (type && type === 'spots') {
                    return data.map(({data, config}) => {
                        data.map(d => d.userUid = JSON.parse(config.data).peep)
                        return data;
                    });
                } else {
                    let returnObj = {};
                    data.map((request) => {
                        let name = request.config.url.split(this.url)[1];
                        returnObj[name] = request;
                    })
                    return returnObj;
                }
            });
        } catch (e) {
            console.error(e)
        }
    }
    async searchUsers({term}) {
        try {
            return await this.ax.request({
                url: 'searchUsers',
                method: 'post',
                data: { term }
            })
        } catch (e) {
            Vue.toasted.global.my_app_error({
                message : 'Error Code: 232234'
            });
        }
    }
    async tagSearch (value) {
        try {
            return await this.ax.request({
                url: 'search-tags',
                method: 'post',
                data: { term: value }
            })
        } catch (e) {
            Vue.toasted.global.my_app_error({
                message : 'Error Code: tag search'
            });
        }
    }
    async addCustomer(options) {
        try {
            return await this.ax.request({
                url: 'addCustomer',
                method: 'post',
                data: options
            })
        } catch (e) {
            Vue.toasted.global.my_app_error({
                message : 'Error Code: token'
            });
        }
    }

    async addChurch({title, lat, long, description, primaryImage, tags}) {
        return await this.ax.request({
            url: 'addChurch',
            method: 'post',
            data: {
                title,
                lat,
                long,
                description,
                primaryImage,
                tags
            }
        })
        .catch(e => {
            Vue.toasted.global.my_app_error({
                message : e.message
            });
        })
    }
}