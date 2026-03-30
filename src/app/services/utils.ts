import { inject, Injectable } from '@angular/core';
import { LoadingController, ToastController, AlertController, ModalController, ToastOptions, AlertOptions, ModalOptions } from '@ionic/angular/standalone'
import { Camera, CameraSource, CameraResultType } from '@capacitor/camera';
import { Router } from '@angular/router';

@Injectable({
    providedIn: 'root',
})
export class Utils {
    loadingCtrl = inject(LoadingController);
    toastCtrl = inject(ToastController);
    alertCtrl = inject(AlertController);
    modalCtrl = inject(ModalController);
    router = inject(Router);

    // Loading es un componente que se muestra mientras se realiza una tarea que puede tardar un tiempo, como una petición a un servidor o la carga de datos.
    // El método showLoading crea y devuelve un nuevo componente de loading con el spinner 'crescent'.
    async showLoading() {
        return this.loadingCtrl.create({ spinner: 'crescent' });

    }

    // Toast es un componente que se muestra en la parte inferior de la pantalla para mostrar mensajes breves al usuario
    async showToast(opts: ToastOptions) {
        const toast = await this.toastCtrl.create(opts);
        await toast.present();
    }

    //alert
    showAlert(opts: AlertOptions) {
        return this.alertCtrl.create(opts);
    }

    //Navigate
    routerLink(path: string) {
        this.router.navigate([path]);
    }


    //Modal

    async showModal(opts: ModalOptions) {
        const modal = await this.modalCtrl.create(opts);
        await modal.present();

        const { data } = await modal.onWillDismiss();
        if (data) {
            return data;
        }
    }

    dissmissModal(data?: any) {
        this.modalCtrl.dismiss(data);
    }

    saveInLocalStorage(key: string, value: string) {
        return localStorage.setItem(key, JSON.stringify(value));
    }

    getFromLocalStorage<T>(key: string): T | null {
        const item = localStorage.getItem(key);
        if (item) {
            return JSON.parse(item) as T;
        }
        return null;
    }

    //IMAGE
    async takeImage() {
        return await Camera.getPhoto({
            quality: 90,
            allowEditing: true,
            resultType: CameraResultType.DataUrl,
            source: CameraSource.Prompt,
            promptLabelHeader: 'Selecciona una imagen',
            promptLabelPhoto: 'Tomar foto',
            promptLabelPicture: 'Elegir de galería',
            promptLabelCancel: 'Cancelar',
        });
    }

}
