import { DisplayLevel } from "../models/index.js";
import { getHtmlTable } from "./getHtmlTable.js";

const defaultDisplayLevel: DisplayLevel[] = [
  "pass",
  "fail",
  "flaky",
  "skipped",
];

describe("getHtmlTable", () => {
  it("should return the HTML table with error column", async () => {
    const tests: any = [
      {
        title: "Test 1",
        results: [
          {
            status: "passed",
            duration: 1000,
            retry: 0,
            error: null,
          },
        ],
        parent: {
          title: "Parent Title",
        },
      },
      {
        title: "Test 2",
        results: [
          {
            status: "failed",
            duration: 2000,
            retry: 1,
            error: {
              message: "Test failed",
            },
          },
        ],
        parent: null,
      },
      {
        title: "Test 3",
        results: [
          {
            status: "failed",
            duration: null,
            retry: null,
            error: {
              message: "Test failed",
            },
          },
        ],
      },
    ];

    const result = await getHtmlTable(
      tests,
      false,
      false,
      true,
      defaultDisplayLevel,
    );

    const expected = `
<br>
<table role="table">
<thead>
<tr>
<th width="40%">Test</th>
<th>Status</th>
<th>Duration</th>
<th>Retries</th>
<th width="60%">Error<img width="10000" height="0" align="left"></th>
</tr>
</thead>
<tbody>
<tr>
<td>Parent Title > Test 1</td>
<td>✅&nbsp;Pass</td>
<td>1s</td>
<td></td>
<td></td>
</tr>
<tr>
<td>Test 2</td>
<td>❌&nbsp;Fail</td>
<td>2s</td>
<td>1</td>
<td>Test failed</td>
</tr>
<tr>
<td>Test 3</td>
<td>❌&nbsp;Fail</td>
<td></td>
<td></td>
<td>Test failed</td>
</tr>
</tbody>
</table>
`;

    expect(result?.trim()).toEqual(expected.trim());
  });

  it("should return the HTML table with error column (excluding passed tests)", async () => {
    const tests: any = [
      {
        title: "Test 1",
        results: [
          {
            status: "passed",
            duration: 1000,
            retry: 0,
            error: null,
          },
        ],
        parent: {
          title: "Parent Title",
        },
      },
      {
        title: "Test 2",
        results: [
          {
            status: "failed",
            duration: 2000,
            retry: 1,
            error: {
              message: "Test failed",
            },
          },
        ],
        parent: null,
      },
      {
        title: "Test 3",
        results: [
          {
            status: "failed",
            duration: null,
            retry: null,
            error: {
              message: "Test failed",
            },
          },
        ],
      },
    ];

    const result = await getHtmlTable(tests, false, false, true, [
      "fail",
      "flaky",
      "skipped",
    ]);

    const expected = `
<br>
<table role="table">
<thead>
<tr>
<th width="40%">Test</th>
<th>Status</th>
<th>Duration</th>
<th>Retries</th>
<th width="60%">Error<img width="10000" height="0" align="left"></th>
</tr>
</thead>
<tbody>
<tr>
<td>Test 2</td>
<td>❌&nbsp;Fail</td>
<td>2s</td>
<td>1</td>
<td>Test failed</td>
</tr>
<tr>
<td>Test 3</td>
<td>❌&nbsp;Fail</td>
<td></td>
<td></td>
<td>Test failed</td>
</tr>
</tbody>
</table>
`;

    expect(result?.trim()).toEqual(expected.trim());
  });

  it("should not return a table when no tests are provided (without error column)", async () => {
    const result = await getHtmlTable(
      [],
      false,
      false,
      false,
      defaultDisplayLevel,
    );

    expect(result).toBeUndefined();
  });

  it("should not return a table when no tests are provided (including error column)", async () => {
    const result = await getHtmlTable(
      [],
      false,
      false,
      true,
      defaultDisplayLevel,
    );

    expect(result).toBeUndefined();
  });

  it("should return the HTML table with annotations row", async () => {
    const tests: any = [
      {
        title: "Test 1",
        results: [
          {
            status: "passed",
            duration: 1000,
            retry: 0,
            error: null,
          },
          {
            status: "failed",
            duration: 2000,
            retry: 1,
            error: {
              message: "Test failed",
            },
          },
        ],
        annotations: [{ type: "info", description: "Annotation 1" }],
      },
    ];

    const result = await getHtmlTable(
      tests,
      true,
      false,
      false,
      defaultDisplayLevel,
    );

    const expected = `
<br>
<table role="table">
<thead>
<tr>
<th width="100%">Test<img width="10000" height="0" align="left"></th>
<th>Status</th>
<th>Duration</th>
<th>Retries</th>
</tr>
</thead>
<tbody>
<tr>
<td colspan="4"><p><strong>info</strong>: Annotation 1</p></td>
</tr>
<tr>
<td>Test 1</td>
<td>❌&nbsp;Fail</td>
<td>2s</td>
<td>1</td>
</tr>
</tbody>
</table>`;

    expect(result?.trim()).toEqual(expected.trim());
  });

  it("should return the HTML table with annotations and tags columns", async () => {
    const tests: any = [
      {
        title: "Test 1",
        results: [
          {
            status: "passed",
            duration: 1000,
            retry: 0,
            error: null,
          },
          {
            status: "failed",
            duration: 2000,
            retry: 1,
            error: {
              message: "Test failed",
            },
          },
        ],
        tags: ["@tag1", "@tag2"],
        annotations: [{ type: "info", description: "Annotation 1" }],
      },
      {
        title: "Test 2",
        results: [
          {
            status: "failed",
            duration: 2000,
            retry: 1,
            error: {
              message: "Test failed",
            },
          },
        ],
        tags: ["@tag1"],
      },
    ];

    const result = await getHtmlTable(
      tests,
      true,
      true,
      true,
      defaultDisplayLevel,
    );

    const expected = `
<br>
<table role="table">
<thead>
<tr>
<th width="40%">Test</th>
<th>Status</th>
<th>Duration</th>
<th>Retries</th>
<th>Tags</th>
<th width="60%">Error<img width="10000" height="0" align="left"></th>
</tr>
</thead>
<tbody>
<tr>
<td colspan="6"><p><strong>info</strong>: Annotation 1</p></td>
</tr>
<tr>
<td>Test 1</td>
<td>❌&nbsp;Fail</td>
<td>2s</td>
<td>1</td>
<td>tag1, tag2</td>
<td>Test failed</td>
</tr>
<tr>
<td>Test 2</td>
<td>❌&nbsp;Fail</td>
<td>2s</td>
<td>1</td>
<td>tag1</td>
<td>Test failed</td>
</tr>
</tbody>
</table>`;

    expect(result?.trim()).toEqual(expected.trim());
  });

  it("should return the HTML table with annotations in column", async () => {
    const tests: any = [
      {
        title: "Test 1",
        results: [
          {
            status: "passed",
            duration: 1000,
            retry: 0,
            error: null,
          },
          {
            status: "failed",
            duration: 2000,
            retry: 1,
            error: {
              message: "Test failed",
            },
          },
        ],
        annotations: [{ type: "info", description: "Annotation 1" }],
      },
    ];

    const result = await getHtmlTable(
      tests,
      true,
      false,
      false,
      defaultDisplayLevel,
      true,
    );

    const expected = `
<br>
<table role="table">
<thead>
<tr>
<th width="67%">Test</th>
<th>Status</th>
<th>Duration</th>
<th>Retries</th>
<th width="33%">Annotations<img width="10000" height="0" align="left"></th>
</tr>
</thead>
<tbody>
<tr>
<td>Test 1</td>
<td>❌&nbsp;Fail</td>
<td>2s</td>
<td>1</td>
<td><p><strong>info</strong>: Annotation 1</p></td>
</tr>
</tbody>
</table>`;

    expect(result?.trim()).toEqual(expected.trim());
  });

  it("should return the HTML table with annotations column with no annotation", async () => {
    const tests: any = [
      {
        title: "Test 1",
        results: [
          {
            status: "passed",
            duration: 1000,
            retry: 0,
            error: null,
          },
          {
            status: "failed",
            duration: 2000,
            retry: 1,
            error: {
              message: "Test failed",
            },
          },
        ],
      },
    ];

    const result = await getHtmlTable(
      tests,
      true,
      false,
      false,
      defaultDisplayLevel,
      true,
    );

    const expected = `
<br>
<table role="table">
<thead>
<tr>
<th width="67%">Test</th>
<th>Status</th>
<th>Duration</th>
<th>Retries</th>
<th width="33%">Annotations<img width="10000" height="0" align="left"></th>
</tr>
</thead>
<tbody>
<tr>
<td>Test 1</td>
<td>❌&nbsp;Fail</td>
<td>2s</td>
<td>1</td>
<td></td>
</tr>
</tbody>
</table>`;

    expect(result?.trim()).toEqual(expected.trim());
  });

  it("should list a test that never ran when attachments are uploaded", async () => {
    // For example after `maxFailures` stopped the run
    const tests: any = [
      { title: "never runs", results: [], outcome: () => "skipped" },
    ];

    const result = await getHtmlTable(
      tests,
      false,
      false,
      true,
      defaultDisplayLevel,
      false,
      { custom: async () => undefined },
    );

    expect(result).toContain("<td>never runs</td>");
    expect(result).toContain("Skipped</td>");
  });
});
