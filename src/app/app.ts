import { HttpClient } from "@angular/common/http";
import { Component, inject, Injectable } from "@angular/core";
import {
  injectQuery,
  queryOptions,
} from "@tanstack/angular-query-experimental";
import { lastValueFrom, map, of, timer } from "rxjs";

@Injectable()
export class DataService {
  private readonly http = inject(HttpClient);

  getApp() {
    return this.http.get<{ title: string }>("/api/app");
  }
}

@Injectable()
export class QueriesService {
  private readonly dataService = inject(DataService);

  appQuery = () =>
    queryOptions({
      queryKey: ["app"],
      queryFn: () => lastValueFrom(this.dataService.getApp()),
    });
}

@Component({
  selector: "app-root",
  templateUrl: "./app.html",
  styleUrl: "./app.css",
})
export class App {
  queriesService = inject(QueriesService);

  appQuery = injectQuery(() => this.queriesService.appQuery());

  // Uncomment the line below to make the test fail
  // app = this.appQuery.data;
}
