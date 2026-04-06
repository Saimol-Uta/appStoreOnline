import { Component, inject, Input, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonHeader, IonButton, IonToolbar, IonButtons, IonTitle, IonIcon, IonBackButton } from '@ionic/angular/standalone';
import { Utils } from 'src/app/services/utils';

@Component({
    selector: 'app-header',
    templateUrl: './header.component.html',
    styleUrls: ['./header.component.scss'],
    imports: [IonHeader, IonButton, IonToolbar, IonButtons, IonTitle, IonIcon, IonBackButton, RouterLink]
})
export class HeaderComponent implements OnInit {
    @Input() title!: string;
    @Input() backbutton!: string;
    @Input() isModal!: boolean;

    utilsSrv = inject(Utils);

    constructor() { }

    ngOnInit() { }
    onClick() {

        this.utilsSrv.dissmissModal();

    }
}