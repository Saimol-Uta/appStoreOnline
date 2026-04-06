import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { IonContent, IonItem, IonIcon, IonButton } from '@ionic/angular/standalone';
import { HeaderComponent } from 'src/app/shared/ui/header/header.component';
import { LogoComponent } from 'src/app/shared/ui/logo/logo.component';
import { CustomInputComponent } from 'src/app/shared/ui/custom-input/custom-input.component';
import { RouterLink } from '@angular/router';
import { Utils } from 'src/app/services/utils';
import { Firebase } from 'src/app/services/firebase';
import { User } from 'src/app/models/user';
@Component({
    selector: 'app-sign-up',
    templateUrl: './sign-up.page.html',
    styleUrls: ['./sign-up.page.scss'],
    standalone: true,
    imports: [IonButton, IonIcon, IonItem, CommonModule, FormsModule, HeaderComponent,
        LogoComponent, CustomInputComponent, IonContent, ReactiveFormsModule, RouterLink

    ]
})
export class SignUpPage implements OnInit {
    form = new FormGroup({
        uid: new FormControl(),
        name: new FormControl('', [Validators.required, Validators.minLength(3)]),
        email: new FormControl('', [Validators.required, Validators.email]),
        password: new FormControl('', [Validators.required, Validators.minLength(6)])
    })

    utils = inject(Utils);
    firebaseSrv = inject(Firebase);


    constructor() { }

    ngOnInit() {
    }

    async submit() {
        if (this.form.valid) {
            const loading = await this.utils.showLoading()
            await loading.present()
            this.firebaseSrv.signUp(this.form.value as User).then(async res => {
                await this.firebaseSrv.updateUser(this.form.value.name!)
                let uid = res.user.uid
                this.form.controls.uid.setValue(uid)
                this.setUserInfo(uid)
            }).catch(error => {
                this.utils.showToast({
                    message: error.message,
                    duration: 1500,
                    color: 'danger',
                    position: 'middle',
                    icon: 'alert-circle-outline'
                })
            }).finally(() => {
                loading.dismiss()
            })
        }
    }


    async setUserInfo(uid: string) {
        let path = `users/${uid}`;
        delete this.form.value.password;

        this.firebaseSrv.setDocument(path, this.form.value).then(async res => {
            this.utils.saveInLocalStorage('user', this.form.value);
            this.utils.routerLink('/list')
            this.utils.showToast({
                message: 'bienvenido ' + this.form.value.name,
                duration: 2000,
                color: 'primary',
                position: 'middle',
                icon: 'person-circle-outline'
            })
            this.form.reset();
        }).catch(err => {
            this.utils.showToast({
                message: err.message,
                duration: 2000,
                color: 'danger',
                position: 'middle',
                icon: 'alert-circle-outline'
            })
        });
    }

}
