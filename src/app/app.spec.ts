import { TestBed } from "@angular/core/testing";
import { App, DataService, QueriesService } from "./app";
import {
  provideTanStackQuery,
  QueryClient,
} from "@tanstack/angular-query-experimental";
import { of } from "rxjs";

describe("App", () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        provideTanStackQuery(new QueryClient()),
        {
          provide: DataService,
          useValue: { getApp: () => of({ title: "test-when-stable" }) },
        },
        QueriesService,
      ],
    }).compileComponents();
  });

  it("should create the app", async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();

    expect(fixture.componentInstance.appQuery.data()).toEqual({
      title: "test-when-stable",
    });
  });
});
