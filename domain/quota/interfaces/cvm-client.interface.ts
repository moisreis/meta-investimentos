/**
 * @summary
 * Defines the contract for the **CVM** data client.
 *
 * @remarks
 * Implementations fetch raw `INF_DIARIO` monthly archives. A
 * missing archive resolves to `null`.
 *
 * @example
 * const CLIENT: ICvmClient = new CvmClient(CONFIG);
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */
export interface ICvmClient {
  /**
   * @summary
   * Fetches the raw bytes of a monthly `INF_DIARIO` file.
   *
   * @remarks
   * Returns null when the source has no file for the requested
   * month.
   *
   * @param year - The four-digit year of the file.
   *
   * @returns The file bytes or `null`.
   *
   * @example
   * const BYTES = await CLIENT.fetchMonthlyFile(2026, 9);
   */
  fetchMonthlyFile(
    year: number,
    month: number
  ): Promise<Buffer | null>
}
