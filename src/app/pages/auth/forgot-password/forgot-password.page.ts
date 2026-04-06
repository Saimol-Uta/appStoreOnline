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
@Component({
    selector: 'app-forgot-password',
    templateUrl: './forgot-password.page.html',
    styleUrls: ['./forgot-password.page.scss'],
    standalone: true,
    imports: [IonButton, IonIcon, IonItem, CommonModule, FormsModule, HeaderComponent,
        LogoComponent, CustomInputComponent, IonContent, ReactiveFormsModule, RouterLink

    ]
})
export class ForgotPasswordPage implements OnInit {
    form = new FormGroup({
        email: new FormControl('', [Validators.required, Validators.email]),
    })
    constructor() { }

    utils = inject(Utils);
    firebaseSrv = inject(Firebase);


    ngOnInit() {
    }

    async submit() {
        if (this.form.valid) {
            const loading = await this.utils.showLoading();
            await loading.present();

            this.firebaseSrv.sendRecoveryEmail(this.form.value.email!).then(() => {
                this.utils.showToast({
                    message: 'Correo de recuperación enviado. Revisa tu bandeja de entrada.',
                    duration: 2500,
                    color: 'primary',
                    position: 'middle',
                    icon: 'mail-outline'
                });
                this.form.reset();
                this.utils.routerLink('/auth');
            }).catch(error => {
                this.utils.showToast({
                    message: error.message,
                    duration: 1500,
                    color: 'danger',
                    position: 'middle',
                    icon: 'alert-circle-outline'
                });
            }).finally(() => {
                loading.dismiss();
            });
        }
    }

}
